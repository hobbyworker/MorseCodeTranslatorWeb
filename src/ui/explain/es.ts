import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "El n.º 131 del Reglamento Telegráfico de la UIT (Ginebra, 1958) permite usar estas letras y señales «en las relaciones entre los países que las admitan»: ä o æ `.-.-`, á o å `.--.-`, ch `----`, ñ `--.--`, ö o ø `---.`, ü `..--`. Las dos letras unidas por «o» son una sola señal; quien recibe no puede saber cuál de las dos se envió.",
    },
    {
        p: "En el reglamento de Bruselas de 1928 estas letras estaban en la tabla de letras morse. En el reglamento de Ginebra de 1958 son para los países que las admitan, y la Recomendación F.1 del CCITT (1980) las recoge «en las relaciones en que se haya autorizado el uso de ciertas letras acentuadas mediante acuerdo especial entre Administraciones». La norma actual, UIT-R M.1677-1, no tiene ninguna, solo la e acentuada (É). De los documentos de la UIT que encontró el traductor, el más reciente que las da es la F.1 (1980).",
    },
    {
        p: "Sus señales no son las de ninguna letra internacional, pero el traductor las lee como letras propias de cada idioma: `---.` es Ö en alemán y Ó en polaco, y `.--.-` es Á en español y Å en sueco. Por eso, al pasar el morse a texto, elige en «Idioma del código morse» el idioma en que se lee.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH son las letras c y h enviadas como una sola señal. El traductor envía la ch del cuadro de texto como c y h —para que la ch del inglés y de otros idiomas no se convierta en `----`— y lee `----` en morse como CH. La tecla CH está entre las teclas cuando «Qué muestran las teclas» es «Por carácter» o «Ambos».",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Enviar una letra que no tiene señal en la tabla como la letra sin sus diacríticos es una decisión propia del traductor. Los reglamentos de la UIT solo admiten las letras de la tabla y no dicen cómo enviar las demás. El reglamento telegráfico de Polonia de 1931 (§ 88) permitía escribir en un telegrama letras latinas con diacríticos, pero reproducirlas sin ellos donde enviarlos fuera difícil; el reglamento de servicios postales y de telecomunicaciones de Brasil de 1951 (art. 161) hacía omitir los acentos de las letras donde el aparato no pudiera reproducirlos; y el reglamento de la UIT de 1958 (n.º 89) hace enviar la e acentuada como e en los telégrafos impresores, no en morse. El traductor lo hace con todas las letras con diacríticos. Una letra que falta en la tabla del idioma elegido se envía sin sus diacríticos aunque la tabla de otro idioma tenga una señal para ella: en español, la Ó se envía como O, aunque el polaco tiene una señal para la Ó. Una letra que es una letra por sí misma y no una letra con un diacrítico encima, como la Ł, se conserva tal cual: escribirla cambia el «Idioma del código morse» a un idioma que la tiene.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Unión Internacional de Telecomunicaciones (UIT), 1959 — Biblioteca y Archivos de la UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Art. 16, n.º 131 (p. 21), letras y señales entre los países que las admitan; n.º 89 (p. 15), la e acentuada en los telégrafos impresores",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Oficina de la Unión Telegráfica Internacional (Berna), 1928 — Biblioteca y Archivos de la UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Sección A, «Signaux du code Morse» (p. 41) — ä, á o å, ch, é, ñ, ö, ü en la tabla de letras",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Comité Consultivo Internacional Telegráfico y Telefónico (CCITT), 1980 — Biblioteca y Archivos de la UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, «Transmission of accented letters (other than e)» (p. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Unión Internacional de Telecomunicaciones (UIT), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Letras de la a a la z y la e acentuada; cifras, puntuación y duraciones",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Ministro de Correos y Telégrafos de Polonia, Dziennik Ustaw 1931 n.º 36, pos. 275 — base de datos de actos jurídicos del Sejm",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — letras latinas con diacríticos, sin ellos donde enviarlos sea difícil",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Decreto del presidente de Brasil, derogado en 1979 — Presidencia de Brasil (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Art. 161 — las letras de un telegrama son de la A a la Z; se omiten los acentos que el aparato no puede reproducir (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in Spanish of Spain, made from the English.
export const es: Explanation = {
    list: "Explicaciones por idioma",
    pages: {
        international: {
            title: "Internacional (latino)",
            summary: "Norma UIT-R M.1677-1",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "La Recomendación UIT-R M.1677-1, «Código Morse internacional» (octubre de 2009), de la Unión Internacional de Telecomunicaciones (UIT): la norma que define el código morse internacional que se usa hoy. Las letras, cifras, signos de puntuación y señales de las tablas de abajo se toman de su sección 1.1, y no se añade nada que ella no tenga.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Dos pares comparten señal. El signo de multiplicación × se envía como la letra X, como dice la Recomendación (3.2), así que `-..-` se lee como X al pasar a texto. La «Invitación a transmitir» es la señal de la K y se lee como K.",
                },
                {
                    p: "Un carácter que la Recomendación no tiene (! & $ ; % y otros) no se convierte en morse; aparece como `#` en el cuadro de código morse. Una señal que no es ningún carácter aparece como `#` en el cuadro de texto.",
                },
                {
                    p: "Una letra latina con diacríticos que la Recomendación no tiene (à, ç, ñ, ö y otras) se envía sin sus diacríticos y, al pasar a texto, se lee como esa letra sin ellos — la ß como ss (la regla de la ortografía alemana), la đ como d, la œ como o y e. Es una decisión propia del traductor. Si en «Idioma del código morse» se elige un idioma que tiene una señal para la letra (alemán, español, polaco y otros), se envía con esa señal. Una letra que es una letra por sí misma y no una letra con un diacrítico encima, como la Ł, cambia el «Idioma del código morse» a un idioma que la tiene.",
                },
                { h: "Duraciones" },
                {
                    p: "La sección 2 de la Recomendación fija todas las duraciones en puntos. Una raya dura tres puntos; el espacio entre las partes de una letra, un punto; entre letras, tres; entre palabras, siete. El traductor reproduce el sonido con estas duraciones y, al leer un archivo de audio, el micrófono o el manipulador telegráfico, distingue los puntos de las rayas, y las letras de las palabras, con las mismas proporciones.",
                },
                { h: "Velocidad" },
                {
                    p: "La Recomendación no fija ninguna velocidad. La velocidad del traductor en «palabras por minuto» cuenta cuántas veces por minuto se enviaría la palabra PARIS. Con las duraciones de arriba, PARIS dura 50 puntos, incluido el espacio que la sigue, así que a 20 palabras por minuto un punto dura 60 milisegundos.",
                },
                { h: "Cómo se escribe" },
                {
                    p: "La Recomendación no dice cómo se escribe el morse en un texto. El traductor escribe el punto como `.` y la raya como `-` («Notación» los cambia a `·` `−`), y pone un espacio entre letras y `/` entre palabras.",
                },
                {
                    p: "El morse que se pone en el cuadro de código morse también puede escribirse de otras formas: los puntos como `.` `·` `•`, las rayas como `-` `−` `–` `_`, y las palabras separadas por `/`, `|` o tres espacios o más.",
                },
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Unión Internacional de Telecomunicaciones (UIT), octubre de 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 letras, cifras, signos de puntuación y señales; 2 duraciones; 3.2 el signo de multiplicación",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Coreano",
            summary: "Reglamento de estaciones de radio de Corea, anexo 1",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales de las letras hangul siguen el anexo 1 del 「무선국의 운용 등에 관한 규정」 (Reglamento sobre la Operación de Estaciones de Radio, aviso de la Oficina Central de Gestión de Radio) de la República de Corea, «Código morse para radiotelegrafía — A. Coreano»: 14 consonantes y 12 vocales, 26 letras en total.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Cada una de las 26 señales es la señal de una letra latina del código internacional: `.-` es A en el código internacional y ㅗ en coreano. La señal sola no permite saber cuál es, así que, para pasar el morse a texto, se elige en «Idioma del código morse» el idioma en que se lee.",
                },
                { h: "Consonantes dobles, vocales compuestas, grupos finales" },
                {
                    p: "La tabla del reglamento no tiene señal para ㄲ ㄸ ㅃ ㅆ ㅉ, ni para ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. La Ortografía coreana (한글 맞춤법), artículo 4, nota 1, las presenta como letras «que se escriben combinando dos o más letras». Por eso el traductor envía cada una como las letras que la forman, en el orden en que se escriben. Un grupo consonántico final (ㄳ ㄺ y similares) son dos consonantes escritas juntas, y se envía de la misma forma.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ y ㅔ tienen señal en el reglamento, así que ㅙ se envía como ㅗ ㅐ y ㅞ como ㅜ ㅔ.",
                },
                { h: "Entre sílabas" },
                {
                    p: "El reglamento no fija el espacio entre sílabas. La edición coreana de «Ética y procedimientos operativos para el radioaficionado», de la Unión Internacional de Radioaficionados (IARU), añade una nota de traducción: «en hangul, se dejan cinco puntos entre un carácter y el siguiente». El traductor la sigue: tres puntos entre letras, como entre las letras del código internacional; cinco entre sílabas; siete entre palabras. Por escrito, las sílabas van separadas por dos espacios.",
                },
                {
                    p: "El morse sin espacio entre sílabas se agrupa en sílabas letra a letra, como un teclado coreano une las letras que se escriben una tras otra. Así, una palabra con una consonante doble puede salir de otra forma: `-.- . .-- .-- .` puede ser 아빠 o 압바. El morse con las sílabas separadas vuelve tal como era, sin nada que adivinar.",
                },
                { h: "Coreano mezclado con letras latinas" },
                {
                    p: "El reglamento no tiene ninguna señal para pasar del coreano a las letras latinas dentro de un mensaje. Como la misma señal es una letra distinta en cada tabla, un texto mezclado enviado sin ninguna marca deja a quien lo recibe sin poder saber dónde empiezan las letras latinas.",
                },
                {
                    p: "Por eso el traductor pone `-.-.-` donde el texto pasa del hangul a las letras latinas o al revés y, al leer morse, cambia de tabla donde encuentra esa señal. En la UIT-R M.1677-1 es la señal de comienzo, que se envía «para preceder a toda transmisión», y en el anexo 1 del reglamento, la «señal de inicio de la comunicación». No es letra de ninguna de las dos tablas, así que no puede tomarse por una. El reglamento no fija esta marca: es un método propio del traductor.",
                },
                {
                    p: "Las cifras y los signos de puntuación tienen las mismas señales en ambas, así que no necesitan cambio de tabla. La tecla «Hangul/latino», que está entre las teclas cuando «Qué muestran las teclas» es «Por carácter» o «Ambos», pone la señal y cambia las teclas a las otras letras.",
                },
                { h: "Cifras y signos de puntuación" },
                {
                    p: "Al leer en coreano, las cifras y los signos de puntuación son los de la norma internacional (UIT-R M.1677-1). Cada uno tiene cinco o seis elementos, así que ninguno se toma por una letra hangul, que tiene cuatro o menos.",
                },
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Reglamento sobre la operación de estaciones de radio)",
                            by: "Oficina Central de Gestión de Radio, República de Corea — Centro de Información Legal de Corea",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Anexo 1, «1. Código morse para radiotelegrafía», A. Coreano; la «señal de inicio de la comunicación» entre sus signos",
                        },
                        {
                            title: "한글 맞춤법 (Ortografía coreana)",
                            by: "Aviso 2017-12 del Ministerio de Cultura, Deporte y Turismo — Instituto Nacional de la Lengua Coreana",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Artículo 4, nota 1: letras que se escriben combinando dos o más letras",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ética y procedimientos operativos para el radioaficionado, edición coreana)",
                            by: "Unión Internacional de Radioaficionados (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Página 25, la nota de traducción sobre el espacio entre caracteres hangul",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Unión Internacional de Telecomunicaciones (UIT), octubre de 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "La señal de comienzo; cifras y signos de puntuación",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Japonés",
            summary: "Normas de Operación de Estaciones de Radio, tabla anexa 1",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales de los kana siguen el 「無線局運用規則」 (Normas de Operación de Estaciones de Radio, Norma n.º 17 de 1950 de la Comisión Reguladora de Radio) de Japón. Su artículo 12 establece el código morse de su tabla anexa 1 como el código de la radiotelegrafía morse, y el apartado «1 和文» (texto japonés) de esa tabla da señales a 48 kana, a la marca de sonorización (゛) y a la de semisonorización (゜), a las cifras y a cinco signos.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Los kana también comparten sus señales con el código internacional: `.-` es A en el código internacional e イ en japonés. Por eso, para pasar el morse a texto, se elige en «Idioma del código morse» el idioma en que se lee.",
                },
                {
                    p: "Las cifras tienen las señales internacionales. La tabla las escribe 一 … 〇; el traductor envía igual 一 … 〇 y 1 … 0, y al pasar a texto los lee como 1 … 0.",
                },
                { h: "Kana sonoros, kana pequeños, hiragana" },
                {
                    p: "En la tabla, la marca de sonorización (゛) y la de semisonorización (゜) son caracteres con señal propia. Por eso el traductor envía ガ como カ y ゛, y パ como ハ y ゜, y al pasar el morse a texto une el ゛ o el ゜ al kana anterior. Unicode también descompone ガ en カ y la marca de sonorización (descomposición canónica).",
                },
                { chart: "voiced" },
                {
                    p: "Los kana de la tabla son katakana, y la tabla no tiene kana pequeños (ッ ャ ュ ョ y similares). El traductor envía el hiragana como katakana y los kana pequeños como los de tamaño normal, así que がっこう vuelve como ガツコウ.",
                },
                {
                    p: "Los kanji, el punto `。` y el corchete de apertura `「` no están en la tabla y aparecen como `#`. Los kanji tienen que escribirse con los kana con que se leen.",
                },
                { h: "Japonés mezclado con letras latinas" },
                {
                    p: "La tabla anexa 2 de las Normas da, entre las abreviaturas solo para uso nacional, ホレ («本文», el texto) y ラタ («和文通報の終了又は訂正», el final de un mensaje en japonés, o una corrección), y dice que una abreviatura con una línea encima se envía como una sola señal. El artículo 29 hace terminar un mensaje en japonés con ラタ.",
                },
                {
                    p: "Por eso el traductor pone ラタ `...-.` donde el texto pasa de kana a letras latinas, y ホレ `-..---` donde vuelve, y al leer morse cambia de tabla donde las encuentra. A diferencia de la del coreano, estas son señales de las Normas; usarlas para cambiar de escritura dentro de un texto es un método propio del traductor. El traductor no añade ラタ al final de un mensaje.",
                },
                {
                    p: "Las Normas, tal como se promulgaron en 1950, tenían una abreviatura propia para cambiar entre texto japonés y europeo, ツツ (「和欧文切替符号」). Las Normas vigentes ya no la tienen, así que el traductor usa ラタ y ホレ, que sí tienen.",
                },
                {
                    p: "Las cifras, y los signos de puntuación internacionales cuyas señales no son las de ningún kana (, : ? ' - @), no necesitan cambio de tabla. Un signo de puntuación que comparte señal con un kana o con un signo se envía después de ラタ: el punto internacional `.-.-.-` es 、 en japonés.",
                },
                {
                    p: "Las teclas «A latino» y «A kana», que están entre las teclas cuando «Qué muestran las teclas» es «Por carácter» o «Ambos», ponen estas señales. Las teclas de kana siguen el orden del silabario (gojūon).",
                },
                { h: "Duraciones" },
                {
                    p: "Las notas de la tabla anexa 1 fijan las mismas duraciones que la norma internacional: una raya dura tres puntos; el espacio entre las partes de una señal, un punto; entre señales, tres; entre palabras, siete.",
                },
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Normas de operación de estaciones de radio)",
                            by: "Norma n.º 17 de 1950 de la Comisión Reguladora de Radio — e-Gov, buscador de leyes de Japón",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Artículo 12; tabla anexa 1, «1 和文» y sus notas; tabla anexa 2, «2 (2) abreviaturas solo para uso nacional», ホレ y ラタ; artículo 29, apartado 3",
                        },
                        {
                            title: "官報 号外第126号 (Gaceta Oficial, número extraordinario 126, 30 de noviembre de 1950)",
                            by: "Oficina de Impresión, Ministerio de Hacienda — Colecciones Digitales de la Biblioteca Nacional de la Dieta",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "Las Normas tal como se promulgaron: la abreviatura ツツ, 「和欧文切替符号」, en la tabla anexa 2 (p. 42). La tabla 和文 de la tabla anexa 1 (pp. 32–33) es igual que la actual",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Consorcio Unicode",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, descompuesto como 30AB (カ) 3099 (marca de sonorización)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Chino (simplificado)",
            summary: "Números de cuatro cifras — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Un telegrama chino envía los caracteres han como números. Un libro de códigos da a cada carácter un número de cuatro cifras, y las cuatro cifras se envían en lugar del carácter. El n.º 142 del Reglamento Telegráfico de la UIT (Ginebra, 1958) permite que el texto de un telegrama con origen o destino en China se exprese enteramente en grupos de cuatro cifras tomados del diccionario telegráfico oficial. El traductor convierte un carácter han en las cuatro cifras de su número y las envía con las señales de cifras de la norma internacional (UIT-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Los números son los del 标准电码本 (修订本) (人民邮电出版社, 1983). El libro tiene un número de cuatro cifras y un carácter han en cada casilla. Las casillas tienen formas simplificadas (电 7193, 报 1032), aunque algunas tienen una forma que no es simplificada, como 並 (0017). La tabla del traductor tiene 7078 caracteres.",
                },
                {
                    p: "Las cuatro cifras de un carácter se envían como una palabra aparte, con un espacio de palabra antes y después. 电报 es 7193 1032, que en morse son las dos palabras `--... .---- ----. ...--` y `.---- ----- ...-- ..---`.",
                },
                { h: "De dónde salen los números" },
                {
                    p: "Los números se toman de la propiedad kMainlandTelegraph de la base de datos Han de Unicode (Unihan, Unicode 18.0). Es una propiedad provisional (Provisional), no una parte normativa del estándar Unicode. Según la descripción de Unicode (UAX #38), sus valores proceden de una tabla de conversión publicada en 1984, y en 2018 se corrigieron cotejándolos con este libro (documento de Unicode L2/18-096). El traductor comparó casilla por casilla con su tabla dos páginas del libro reproducidas en ese documento (0000–0099 y 3200–3299), y las encontró iguales. No comparó el libro entero.",
                },
                { h: "El libro de códigos" },
                {
                    p: "Esta es la tabla que usa el traductor. Está plegada de mil en mil números; desplegada, cada tabla de cien es una página del libro. Las tres cifras de una fila y la cifra que hay encima de una casilla forman el número de la casilla.",
                },
                { codebook: true },
                { h: "Lo que decidió el traductor" },
                {
                    list: [
                        "Al pasar a texto — una palabra de cuatro cifras y nada más se lee como el carácter que el libro tiene en ese número, y se queda en cifras donde el libro no tiene ninguno. Un número de cuatro cifras escrito en el texto también se lee como carácter si el libro tiene uno en ese número: ninguno de los documentos que leyó el traductor tiene una señal que distinga un número del número de un carácter.",
                        "Espacios junto a un carácter han — al pasar a texto, un carácter han queda pegado a lo que tiene antes y después. Un espacio escrito junto a uno no vuelve.",
                        "Letras latinas, cifras y puntuación — se envían con las señales de la norma internacional. 。 se envía como punto, 、 como coma, y 「」 『』 como comillas (la tabla de abajo), y al pasar a texto se leen como los signos internacionales.",
                        "Caracteres que el libro no tiene — un carácter han sin número es `#`. Las formas simplificadas y las tradicionales no se envían unas en lugar de otras. Si el texto tiene caracteres que este libro no tiene y el libro de «繁體中文» lee una parte mayor del texto, el «Idioma del código morse» cambia a ese.",
                        "Texto en japonés o coreano — mientras el «Idioma del código morse» es japonés o coreano, y si el texto tiene kana o hangul, los caracteres han no se envían con estos números: también son caracteres de esos idiomas.",
                        "Los códigos de tres letras y las cifras abreviadas — el libro también da a cada casilla un código de tres letras latinas, y los n.os 125–126 del Reglamento Telegráfico de la UIT (1958) permitían señales abreviadas de cifras en un telegrama formado solo por cifras. El traductor no usa ninguno de los dos: un carácter han se envía por su número de cuatro cifras, y una cifra, con las señales de la tabla de arriba.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, n.º 142 — grupos de cuatro cifras en telegramas con origen o destino en China; art. 16, n.os 124–126 — las cifras y las señales abreviadas de cifras",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Consorcio Unicode (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — el número de cada carácter",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Consorcio Unicode, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "La descripción de kMainlandTelegraph — una propiedad provisional (Provisional), derivada de una tabla de conversión de 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, documento L2/18-096 del Comité Técnico de Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "Los valores corregidos según el libro, e imágenes de sus páginas",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — registro del catálogo de la Biblioteca Nacional de la Dieta de Japón",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "El registro del libro: quién lo compiló, su editorial y su año",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Chino (tradicional)",
            summary: "Números de cuatro cifras — 電碼新編, 1976",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Un telegrama chino envía los caracteres han como números. Un libro de códigos da a cada carácter un número de cuatro cifras, y las cuatro cifras se envían en lugar del carácter. El n.º 142 del Reglamento Telegráfico de la UIT (Ginebra, 1958) permite que el texto de un telegrama con origen o destino en China se exprese enteramente en grupos de cuatro cifras tomados del diccionario telegráfico oficial. El traductor convierte un carácter han en las cuatro cifras de su número y las envía con las señales de cifras de la norma internacional (UIT-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Los números son los del 電碼新編 (1976). Así llaman al libro los documentos de Unicode; el traductor no pudo averiguar su editorial. El libro tiene un número de cuatro cifras y un carácter han en cada casilla. Las casillas tienen formas tradicionales (電 7193, 報 1032). La tabla del traductor tiene 9026 caracteres.",
                },
                {
                    p: "Las cuatro cifras de un carácter se envían como una palabra aparte, con un espacio de palabra antes y después. 電報 es 7193 1032, que en morse son las dos palabras `--... .---- ----. ...--` y `.---- ----- ...-- ..---`.",
                },
                { h: "De dónde salen los números" },
                {
                    p: "Los números se toman de la propiedad kTaiwanTelegraph de la base de datos Han de Unicode (Unihan, Unicode 18.0). Es una propiedad provisional (Provisional), no una parte normativa del estándar Unicode. Según la descripción de Unicode (UAX #38), sus valores proceden de una tabla de conversión publicada en 1984, y en 2018 se corrigieron cotejándolos con este libro (documento de Unicode L2/18-289). El traductor comparó casilla por casilla con su tabla dos páginas del libro reproducidas en ese documento (0000–0099 y 3900–3999), y las encontró iguales. No comparó el libro entero.",
                },
                { h: "El libro de códigos" },
                {
                    p: "Esta es la tabla que usa el traductor. Está plegada de mil en mil números; desplegada, cada tabla de cien es una página del libro. Las tres cifras de una fila y la cifra que hay encima de una casilla forman el número de la casilla.",
                },
                { codebook: true },
                { h: "Lo que decidió el traductor" },
                {
                    list: [
                        "Al pasar a texto — una palabra de cuatro cifras y nada más se lee como el carácter que el libro tiene en ese número, y se queda en cifras donde el libro no tiene ninguno. Un número de cuatro cifras escrito en el texto también se lee como carácter si el libro tiene uno en ese número: ninguno de los documentos que leyó el traductor tiene una señal que distinga un número del número de un carácter.",
                        "Espacios junto a un carácter han — al pasar a texto, un carácter han queda pegado a lo que tiene antes y después. Un espacio escrito junto a uno no vuelve.",
                        "Letras latinas, cifras y puntuación — se envían con las señales de la norma internacional. 。 se envía como punto, 、 como coma, y 「」 『』 como comillas (la tabla de abajo), y al pasar a texto se leen como los signos internacionales.",
                        "Las formas del libro y las de hoy — en 61 casillas, la forma que imprimió el libro no es la que se escribe hoy (爲 3634, 説 6141, 戸 2073 y otras). Esas casillas se leen con la forma de hoy (為, 說, 戶), y la forma del libro se envía con el mismo número. La forma de hoy es el carácter que las tablas de correspondencia de CNS 11643 tienen en esa casilla. Las casillas 0066 y 2210 tienen otra forma de un carácter que tiene casilla propia (况 0400, 拼 2178): se leen como ese carácter, que se envía como 0400 y 2178.",
                        "Caracteres que el libro no tiene — un carácter han sin número es `#`. Las formas simplificadas y las tradicionales no se envían unas en lugar de otras. Si el texto tiene caracteres que este libro no tiene y el libro de «简体中文» lee una parte mayor del texto, el «Idioma del código morse» cambia a ese.",
                        "Texto en japonés o coreano — mientras el «Idioma del código morse» es japonés o coreano, y si el texto tiene kana o hangul, los caracteres han no se envían con estos números: también son caracteres de esos idiomas.",
                        "Los códigos de tres letras y las cifras abreviadas — el libro también da a cada casilla un código de tres letras latinas, y los n.os 125–126 del Reglamento Telegráfico de la UIT (1958) permitían señales abreviadas de cifras en un telegrama formado solo por cifras. El traductor no usa ninguno de los dos: un carácter han se envía por su número de cuatro cifras, y una cifra, con las señales de la tabla de arriba.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, n.º 142 — grupos de cuatro cifras en telegramas con origen o destino en China; art. 16, n.os 124–126 — las cifras y las señales abreviadas de cifras",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Consorcio Unicode (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — el número de cada carácter",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Consorcio Unicode, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "La descripción de kTaiwanTelegraph — una propiedad provisional (Provisional), derivada de una tabla de conversión de 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, documento L2/18-289 del Comité Técnico de Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "Los valores corregidos según el libro, e imágenes de sus páginas",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Ministerio de Asuntos Digitales), 2026 — datos abiertos con la licencia Open Government Data License, versión 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "Las formas que se escriben hoy en las casillas 0000–7902 — 61 casillas se leen con estas formas",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Ruso",
            summary: "Guía de aviación civil de la URSS (1974), apéndice 4",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales cirílicas siguen el apéndice 4, «Señales del código morse internacional», de la guía de telecomunicaciones aeronáuticas internacionales (Методические указания по вопросам международной авиационной электросвязи) que el Ministerio de Aviación Civil de la URSS aprobó en 1973 y publicó en 1974. Su tabla escribe cada letra rusa junto a la letra latina que tiene la misma señal, y da señales a 31 letras rusas.",
                },
                {
                    p: "Las señales rusas se ajustaron a las latinas por una orden imperial del 21 de junio de 1856. La orden mandaba sustituir, desde el 1 de septiembre de ese año, la tabla de signos telegráficos por otra nueva en la que, según dice, las letras rusas iguales a las latinas se representan en lo posible con los mismos signos. Las treinta letras que tienen tanto esa tabla como la de la guía llevan las mismas señales. En la tabla de 1856, `..-..` corresponde a Ѣ, y no hay Э.",
                },
                { chart: "letters" },
                {
                    p: "No hemos encontrado ninguna tabla de las señales cirílicas en las leyes vigentes de Rusia. Las reglas del radiodeporte del Ministerio de Deporte de Rusia (2022) definen el código morse como puntos y rayas según la UIT-R M.1677-1, y permiten escribir los radiogramas en letras latinas o cirílicas, pero no dan ninguna tabla para el cirílico. Por eso las letras siguen la tabla de la guía.",
                },
                {
                    p: "Las señales de las letras rusas son las señales de las letras latinas. `.--` es W en el código internacional y В en ruso. Por eso, al pasar el morse a texto, elige en «Idioma del código morse» el idioma en que se lee.",
                },
                { h: "Letras que no están en la tabla: Ё y Ъ" },
                {
                    p: "La tabla de la guía no tiene Ё ni Ъ. El traductor envía la Ё con la señal de la Е y, al pasar a texto, escribe Е. Es una decisión propia del traductor.",
                },
                {
                    p: "La tabla de 1856 tampoco tiene Ъ. Un manual de la Armada soviética de la editorial de las fuerzas armadas, «Наблюдение и связь на военном корабле» (observación y comunicaciones en un buque de guerra, 1949), y el manual TM 11-459 del Departamento de Guerra de EE. UU. (1943) escriben los dos la Ъ como `.--.-.` en sus tablas de morse ruso, y el traductor los sigue. Esa señal es @ en el código internacional, así que en ruso la @ se envía tras un cambio de tabla.",
                },
                { h: "Cifras y puntuación" },
                {
                    p: "Las cifras son las internacionales. La tabla de la guía escribe el punto como `......`, la coma como `.-.-.-`, el signo de exclamación como `--..--`, los paréntesis como `-.--.-` y el punto y coma como `-.-.-.`, y marca estos cinco como «usados solo en la URSS». Esa coma es el punto internacional, y ese signo de exclamación, la coma internacional.",
                },
                {
                    p: "El traductor envía la puntuación como la tiene la norma internacional (UIT-R M.1677-1), porque las reglas actuales del radiodeporte definen el código morse por esa norma. Así, `.-.-.-` es un punto también en ruso.",
                },
                { h: "Ruso mezclado con letras latinas" },
                {
                    p: "Ninguno de los documentos que hemos leído tiene una señal para cambiar entre letras rusas y latinas dentro de un mismo mensaje. El traductor hace lo mismo que con el coreano: pone `-.-.-` donde el texto cambia entre letras cirílicas y latinas y, al leer morse, cambia de tabla con esa señal. Es la señal de comienzo de la norma internacional y no es letra de ninguna de las dos tablas. Es un método propio del traductor. Las cifras y la puntuación no necesitan cambio de tabla.",
                },
                {
                    p: "Las teclas «A latino» y «A cirílico», que están entre las teclas cuando «Qué muestran las teclas» es «Por carácter» o «Ambos», ponen esta señal. Las teclas de letras rusas siguen la disposición de un teclado ruso (ЙЦУКЕН).",
                },
                { h: "Duraciones" },
                {
                    p: "La regla 18.1.2.4 de las reglas del radiodeporte fija las mismas duraciones que la norma internacional: puntos y rayas, de 1 a 3; el espacio dentro de una señal, un punto; entre señales, tres; entre palabras, siete.",
                },
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Ministerio de Aviación Civil de la URSS, 1974 — copia escaneada en Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Apéndice 4, «Сигналы международного кода Морзе» (p. 94) — 31 letras rusas y la puntuación «usada solo en la URSS»",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Colección completa de las leyes del Imperio ruso, 2.ª serie, vol. 31, parte 1)",
                            by: "Imperio ruso, 1856 — biblioteca electrónica de la Biblioteca Histórica Pública Estatal de Rusia",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "N.º 30631 del 21 de junio de 1856, «О введении в Русской телеграфной азбуке единообразных знаков с иностранною» (p. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (el mismo volumen, parte 2)",
                            by: "Imperio ruso, 1856 — biblioteca electrónica de la Biblioteca Histórica Pública Estatal de Rusia",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "La tabla del n.º 30631, «Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук» (p. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Reglas del radiodeporte)",
                            by: "Orden n.º 230 del Ministerio de Deporte de Rusia, del 28 de marzo de 2022",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, definición del código morse; 18.1.2.4, duraciones; 18.2.4.29, radiogramas en cirílico",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Departamento de Guerra de EE. UU., 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Apéndice VII, 2 «Russian Morse characters» (p. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (3.ª ed.)",
                            by: "S. N. Arkhipov — Editorial Militar del Ministerio de las Fuerzas Armadas de la URSS, 1949 — copia escaneada en Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Apéndice II, «Азбука Морзе» (p. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Árabe",
            summary: "Manual TM 11-459 del Departamento de Guerra de EE. UU. (1943)",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "No hemos encontrado ninguna tabla de morse árabe en las leyes, reglamentos o normas de los Estados árabes, ni en los documentos de la Unión Internacional de Telecomunicaciones (UIT). La UIT-R M.1677-1 solo tiene letras latinas, también en su edición árabe. Por eso las señales árabes siguen el apéndice VII, 3 «Arabic Morse characters», del manual TM 11-459, «Instructions for Learning International Morse Characters», que publicó el Departamento de Guerra de EE. UU. en 1943.",
                },
                {
                    p: "Esa tabla es el mismo dibujo, hasta en la forma de sus letras trazadas a mano, que la del artículo de W. H. Worrell «The Arabic Telegraphic Alphabet» en QST, la revista de la American Radio Relay League (ARRL), de enero de 1943: dos impresiones de una misma tabla, no dos tablas que se confirmen entre sí. El artículo dice que la tabla procede del telegrafista de una oficina de telégrafos del Alto Egipto, en la primavera de 1936. No es una tabla cotejada con un documento de un Estado árabe.",
                },
                {
                    p: "Aparte de esa tabla, un artículo del lingüista A. N. Tucker en la revista Bantu Studies, de marzo de 1936, da las señales de ocho letras (ا ء ي خ ط ث ص ض) como ejemplo de «el sistema para transmitir el árabe en Egipto y el Sudán». Las ocho son iguales que en esta tabla. Es un artículo de una revista académica, no un reglamento ni un manual.",
                },
                { chart: "letters" },
                {
                    p: "La tabla da señales a las 28 letras árabes y a la hamza ء. Todas salvo ز `---.`, ش `----` y ع `.-.-` comparten sus señales con letras internacionales. `.-` es A en el código internacional y ا en árabe. Por eso, al pasar el morse a texto, elige en «Idioma del código morse» el idioma en que se lee.",
                },
                { p: "La tabla imprime la letra de y, ī como ى. El traductor la escribe ي." },
                {
                    p: "En la casilla de `...-`, las dos impresiones dibujan la letra como ص, sin punto, con ḍ en letras latinas al lado. QST lo corrigió en marzo de 1943: la letra debía llevar un punto encima, que se perdió en algún momento camino de la imprenta. El manual imprime ese punto sobre la d de al lado, no sobre la letra árabe. Por eso el traductor escribe esta casilla como ض, como hace el artículo de Tucker para `...-`.",
                },
                { h: "Letras que no están en la tabla" },
                {
                    p: "La tabla no tiene ة, ni letras con hamza (أ إ آ ؤ ئ), ni ى final. El traductor envía cada una como la letra sobre la que se escribe: ة como ه, أ إ آ como ا, ؤ como و, ئ y ى como ي. Al pasar a texto se escribe esa letra. Es una decisión propia del traductor.",
                },
                { chart: "sentAs" },
                {
                    p: "Las vocales breves (ـَ ـُ ـِ y similares) y el trazo de alargamiento ـ no se envían. El artículo de QST dice que las vocales breves, aunque son necesarias para el sentido, se omiten porque quien lee el idioma las deduce del contexto.",
                },
                { h: "Cifras y puntuación" },
                {
                    p: "Ninguno de los dos documentos trata las cifras ni la puntuación. El traductor las envía como las tiene la norma internacional (UIT-R M.1677-1). Las cifras arábigo-índicas (٠ … ٩) se envían con las señales de 0 … 9 y, al pasar a texto, se leen como 0 … 9. La coma árabe ، y el signo de interrogación ؟ se envían como la coma y el signo de interrogación internacionales, y se leen como , y ?. ؛, que el código internacional no tiene, aparece como `#`. Es una decisión propia del traductor.",
                },
                { chart: "figures" },
                { h: "Árabe mezclado con letras latinas" },
                {
                    p: "Ninguno de los dos documentos tiene una señal para cambiar entre letras árabes y latinas dentro de un mismo mensaje. El artículo de QST dice que los telegramas en árabe se envían en el código árabe, y los telegramas en idiomas europeos, en el código internacional: un código por telegrama.",
                },
                {
                    p: "El traductor hace lo mismo que con el coreano y el ruso: pone `-.-.-` donde el texto cambia entre letras árabes y latinas y, al leer morse, cambia de tabla con esa señal. Es la señal de comienzo de la norma internacional y no es letra de ninguna de las dos tablas. Es un método propio del traductor. Las cifras y la puntuación no necesitan cambio de tabla.",
                },
                {
                    p: "Las teclas «A latino» y «A árabe», que están entre las teclas cuando «Qué muestran las teclas» es «Por carácter» o «Ambos», ponen esta señal. Las teclas de letras árabes siguen la disposición de un teclado árabe.",
                },
                { h: "Duraciones" },
                {
                    p: "Ninguno de los dos documentos fija duraciones propias para el árabe. El traductor usa las de la norma internacional.",
                },
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Departamento de Guerra de EE. UU., 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Apéndice VII, 3 «Arabic Morse characters» (p. 72)",
                        },
                        {
                            title: "QST, enero de 1943",
                            by: "American Radio Relay League (ARRL) — copia escaneada en Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, «The Arabic Telegraphic Alphabet» (p. 34), y la nota sobre el autor de la p. 16 — de dónde procede la tabla, las vocales breves, los telegramas en árabe y en idiomas europeos",
                        },
                        {
                            title: "QST, marzo de 1943",
                            by: "American Radio Relay League (ARRL) — copia escaneada en Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "«Feed Back» (p. 90) — el punto que faltaba sobre la letra de ḍ en la tabla de enero",
                        },
                        {
                            title: "Bantu Studies, vol. 10, n.º 1 (marzo de 1936)",
                            by: "A. N. Tucker, «African Alphabets and the Telegraph Problem» — artículo de una revista académica, copia escaneada en Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "pp. 67–68 — ocho letras del sistema para transmitir el árabe en Egipto y el Sudán",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Unión Internacional de Telecomunicaciones (UIT), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Solo letras latinas, cifras y puntuación, también en su edición árabe",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Tailandés",
            summary: "Armada Real Tailandesa, manual de procedimientos de comunicaciones navales (2012)",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "No hemos encontrado ninguna tabla de morse tailandés en las leyes de Tailandia ni en los documentos de su regulador de telecomunicaciones (NBTC). Por eso las señales tailandesas siguen el apartado 203.2, «สัญญาณมอร์สไทย» (morse tailandés), del manual «หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี» (procedimientos de comunicaciones navales), que publicó en 2012 el Departamento de Comunicaciones Navales y Tecnologías de la Información de la Armada Real Tailandesa. El departamento escribe que el morse tailandés se usa oficialmente desde el 1 de noviembre de 1912. No hemos encontrado la tabla que se publicó entonces.",
                },
                {
                    p: "La misma tabla aparece en un libro de texto de la Dirección de Comunicaciones y Electrónica de la Real Fuerza Aérea Tailandesa, «ตำราวิชาปฏิบัติการสื่อสาร» (práctica de comunicaciones, 2024), y en el volumen 7 de «สารานุกรมไทยสำหรับเยาวชนฯ», la Enciclopedia Tailandesa para Jóvenes, hecha por encargo real. Las tres coinciden en todas las consonantes y vocales, y difieren en algunas casillas de los signos de tono y otros signos. El traductor sigue el manual de la Armada y, en una casilla en la que los otros dos imprimen otra cosa, sigue a esos dos. Cada una de esas casillas se indica más abajo.",
                },
                { chart: "consonants" },
                {
                    p: "La tabla pone las consonantes del mismo sonido, como ค y ฆ, en una casilla con una sola señal: ค ฆ son `-.-`, ส ศ ษ son `...`. Al pasar a texto se escribe la primera letra de la casilla: ฆ vuelve como ค, y ศ y ษ como ส. Escribir la primera letra es una decisión propia del traductor.",
                },
                {
                    p: "Muchas señales tailandesas son también señales de letras internacionales. `--.` es G en el código internacional y ก en tailandés. Por eso, al pasar el morse a texto, elige en «Idioma del código morse» el idioma en que se lee.",
                },
                { h: "Vocales, signos de tono y otros signos" },
                {
                    p: "La tabla también da una señal a cada signo vocálico, signo de tono y otro signo. No dice en qué orden se envían los signos de una sílaba. El traductor los envía en el orden en que se escriben: ที่ como ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ y ไ comparten casilla y `.-..-`. Al pasar a texto se escribe ใ." },
                { chart: "tones" },
                {
                    p: "La tabla da a ั้ (ไม้ทั้ง, los dos signos de ทั้ง) una señal propia, `.---.`, así que el traductor envía ั seguido de ้ como esa única señal. El libro de texto de la Fuerza Aérea imprime esta casilla como `.----`, que es su propia cifra 1. La tabla de la enciclopedia coincide con el manual de la Armada.",
                },
                {
                    p: "El manual de la Armada da a ็ (ไม้ไต่คู้) la señal de แ, `.-.-`. El libro de texto de la Fuerza Aérea le da `---..`, y una nota bajo la tabla de la enciclopedia dice que ไม้ตรี usa la cifra 7 y ไม้ไต่คู้ la cifra 8; `---..` es la señal de la cifra 8. Además, el manual imprime por error la F como `-.` y la U como `--.-` en la tabla internacional del mismo apartado. Por eso el traductor toma también esta casilla por una errata y envía ็ como `---..`.",
                },
                {
                    p: "๊ tiene `--...`, la señal de la cifra 7, y ็ tiene `---..`, la señal de la cifra 8. ๊ solo va justo después de una consonante o de un signo vocálico que está encima o debajo de una, y ็ solo justo después de una consonante. El traductor lee ahí `--...` como ๊ y `---..` como ็, y en cualquier otro lugar como 7 y 8. Una cifra 7 u 8 en esa posición se envía tras un cambio a letras latinas. Distinguirlos así es una decisión propia del traductor.",
                },
                { chart: "signs" },
                {
                    p: "ฯลฯ también tiene señal propia y se envía como una sola. El manual de la Armada da a ๆ `-.---` y a ฯลฯ `---.-`; el libro de texto de la Fuerza Aérea los tiene al revés. La tabla de la enciclopedia da a ๆ `---.-`, como el libro de texto de la Fuerza Aérea, así que el traductor envía ๆ como `---.-` y ฯลฯ como `-.---`. Las comillas son un signo de la tabla, con la misma señal que las internacionales.",
                },
                { h: "Letras que no están en la tabla" },
                {
                    p: "A la tabla le faltan ฃ y ฅ, que ya no se escriben, y la ๅ de ฤๅ. El traductor las envía como las letras del mismo sonido: ฃ como ข, ฅ como ค, ๅ como า. Es una decisión propia del traductor.",
                },
                { chart: "sentAs" },
                {
                    p: "La tabla pone ฤ, ฤา, ฦ y ฦา en una casilla con una sola señal, `.-.--`. Enviada como esa única señal, ฤา se leería como ฤ, así que el traductor envía ฤา como ฤ y า. ฦ vuelve como ฤ. Los signos para escribir pali y sánscrito, como ฺ y ํ, y ฿ no están en la tabla y aparecen como `#`.",
                },
                { h: "Cifras y puntuación" },
                {
                    p: "El manual dice que las cifras son las internacionales (2.5). Las cifras tailandesas (๐ … ๙) se envían con las señales de 0 … 9 y, al pasar a texto, se leen como 0 … 9. Es una decisión propia del traductor.",
                },
                { chart: "figures" },
                {
                    p: "El resto de la puntuación es la de la norma internacional (UIT-R M.1677-1). / ( = +, cuyas señales son las de letras o signos tailandeses, se envían tras un cambio a letras latinas.",
                },
                { h: "Tailandés mezclado con letras latinas" },
                {
                    p: "El apartado 2.7 del manual, «envío de un mensaje en varios idiomas», hace enviar «EG EG» antes del texto en letras latinas y «ท ท» antes del texto en tailandés, y no pone «ท ท» antes de la primera letra de un mensaje que empieza en tailandés. El traductor usa estas señales: las pone donde el texto cambia entre letras tailandesas y latinas y, al leer morse, cambia de tabla con ellas. «EG EG» se lee como señal solo mientras se lee en tailandés, y «ท ท» solo mientras se lee en código internacional; del otro lado son letras. Las cifras, y la puntuación cuyas señales no son las de ninguna letra tailandesa, no necesitan cambio de tabla.",
                },
                {
                    p: "El manual lo limita a los textos de los mensajes y a las comunicaciones propias de la Armada Real Tailandesa. Usarlo con cualquier texto es una decisión propia del traductor. El manual no fija el espacio entre los dos grupos de «EG EG» o «ท ท»; el traductor los envía separados por un espacio de letra: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "Las teclas «A latino» y «A tailandés», que están entre las teclas cuando «Qué muestran las teclas» es «Por carácter» o «Ambos», ponen estas señales. Las teclas tailandesas tienen las consonantes en el orden ก … ฮ y, debajo, los signos vocálicos, los signos de tono y los demás signos: un teclado tailandés reparte las consonantes en dos niveles.",
                },
                { h: "Duraciones y espacios" },
                {
                    p: "El manual dice que no fija las duraciones ni los espacios del morse tailandés (2.8.1). El traductor usa los de la norma internacional.",
                },
                {
                    p: "Donde hay que separar palabras u oraciones, el manual hace enviar el signo de espacio `.--.--` (2.8.2). El traductor envía el espacio entre palabras tailandesas como este signo y, al leer morse, lee como espacio tanto este signo como un espacio de palabra. La tecla ␣, que está entre las teclas cuando «Qué muestran las teclas» es «Por carácter» o «Ambos», pone este signo.",
                },
                {
                    p: "El libro de texto de la Fuerza Aérea imprime el signo de espacio como `.-..--`, que difiere del de la Armada en un elemento. No hemos encontrado un tercer documento que decida cuál es el correcto. El traductor envía el de la Armada y, al leer morse, lee los dos como espacio.",
                },
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Armada Real Tailandesa, Departamento de Comunicaciones Navales y Tecnologías de la Información, 2012 — sitio del Mando de Adiestramiento de la Flota de la Armada",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 «สัญญาณมอร์สสากล และสัญญาณมอร์สไทย» (pp. 39–42): la tabla, las cifras, los mensajes mixtos, las duraciones, el signo de espacio",
                        },
                        {
                            title: "ยุคแรก (La primera época)",
                            by: "Armada Real Tailandesa, Departamento de Comunicaciones Navales y Tecnologías de la Información",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "El morse tailandés, en uso oficial desde el 1 de noviembre de 1912 (2455 de la era budista)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Real Fuerza Aérea Tailandesa, Dirección de Comunicaciones y Electrónica, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "«ประมวลสัญญาณมอร์สไทย» (pp. 27–29): las señales de ็, ั้, ๆ, ฯลฯ y el signo de espacio",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Fundación de la Enciclopedia Tailandesa para Jóvenes — una enciclopedia hecha por encargo real, no un reglamento ni un manual",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "«โทรคมนาคม (ภาคแรก)», p. 269: la tabla «รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455» y su nota — las señales de ั้ y ๆ, y ไม้ไต่คู้ como la cifra 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Unión Internacional de Telecomunicaciones (UIT), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Cifras y puntuación",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Español",
            summary: "Reglamento Telegráfico de la UIT (1958), n.º 131",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales de las letras del español que no tiene la norma internacional (UIT-R M.1677-1) —Á, Ñ, Ü y CH— siguen el n.º 131 del Reglamento Telegráfico de la Unión Internacional de Telecomunicaciones (UIT) (Ginebra, 1958). La É y las demás letras, las cifras, la puntuación y las duraciones son las de la norma internacional. No hemos encontrado ninguna tabla de letras morse en las leyes de España.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "De ellas, el traductor pone en la tabla del español las letras españolas Á, Ñ, Ü y CH. El n.º 131 da a á y å una sola señal; leída en español, `.--.-` es Á.",
                },
                CH,
                { h: "Letras que no están en la tabla" },
                {
                    p: "Í, Ó y Ú no tienen señal; se envían como I, O y U, sin sus diacríticos, y se leen como esas letras.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ y ¡ no se envían: ninguna tabla los tiene, y el ? o el ! del final de la oración dice lo mismo. Es una decisión propia del traductor. El propio !, que la norma internacional no tiene, aparece como `#` en el cuadro de código morse.",
                },
                { h: "Fuentes" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Francés",
            summary: "Ministerio de Asuntos Militares de Polonia, instrucción sobre el morse (1928), alfabeto francés",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales de las letras francesas que no tiene la norma internacional (UIT-R M.1677-1), À y Ç, siguen el § 6 de «Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a» (Instrucción para el aprendizaje de la transmisión y recepción de signos morse, Łącz. 59), que publicó el Ministerio de Asuntos Militares de Polonia en 1928. Su tabla pone uno junto a otro los alfabetos polaco, francés, alemán y ruso; la columna «alfabeto francés» (Alfabet francuski) tiene à y â `.--.-`, ç `-.-..`, ch `----`, y é, è y ê `..-..`.",
                },
                {
                    p: "No hemos encontrado ningún documento del Estado francés que dé señales a À y Ç, así que el traductor usa uno de otro Gobierno. Dos manuales de la editorial militar francesa Charles-Lavauzelle dan las mismas señales: «Manuel du gradé du génie» (1931) tiene ç `-.-..` y, en una línea, é è ê `..-..`; «Manuel du personnel des transmissions des corps de troupe», de los capitanes Robert y Dain (1935), tiene à `.--.-`, ç `-.-..` y é `..-..`. Ninguno de los dos lo publicó el Ministerio de la Guerra francés. No hemos encontrado ningún reglamento de señales del Ejército francés que se pueda leer.",
                },
                {
                    p: "Son las señales que usó el Ejército francés entre las dos guerras mundiales, no una tabla cotejada con una norma vigente. Las normas de los telegramas no las tienen: las tablas de letras del Reglamento Telegráfico internacional (1928, 1958) no tienen à ni ç.",
                },
                { chart: "letters" },
                {
                    p: "La instrucción pone à y â en una casilla, y é, è y ê en otra. El traductor envía la Â con la señal de la À, y la È y la Ê con la señal de la É, y al pasar a texto las lee como la primera letra de la casilla, À y É: TRÈS vuelve como TRÉS. Leer la primera letra es una decisión propia del traductor.",
                },
                {
                    p: "La Ü `..--` no está en la columna francesa de la instrucción. Es una de las letras que el n.º 131 del Reglamento Telegráfico de la UIT (Ginebra, 1958) permite usar «en las relaciones entre los países que las admitan», y los dos manuales franceses la tienen. El francés la escribe, así que está en la tabla. Las ä y ö de los manuales no son letras francesas y se dejan fuera.",
                },
                {
                    p: "La señal de la À, `.--.-`, es la de las letras opcionales Á y Å de la UIT, y la señal de la Ç, `-.-..`, es la de la Ć polaca. Por eso, al pasar el morse a texto, elige en «Idioma del código morse» el idioma en que se lee. Las cifras, la puntuación y las duraciones son las de la norma internacional (UIT-R M.1677-1). Parte de la puntuación de los manuales no es la de la norma actual —el punto es `......`— y no se usa.",
                },
                CH,
                { h: "Letras que no están en la tabla" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û e Ÿ no tienen señal; se envían sin sus diacríticos, y Œ como OE, y se leen como esas letras.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Ministerio de Asuntos Militares de Polonia (Ministerstwo Spraw Wojskowych), Varsovia, 1928 — aprobada para uso oficial por el segundo viceministro, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 «Znaki Morse'a wg. kolejności alfabetycznej» (pp. 6–7) — la columna «Alfabet francuski»",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — manual de una editorial militar francesa, copia escaneada en Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "«Suppléments. I. Signaux Morse. 1° Alphabet Morse» (p. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert y Capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — manual de una editorial militar francesa, copia escaneada en Internet Archive",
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
            title: "Portugués",
            summary: "Reglamento Telegráfico de la UIT (1958), n.º 131",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "La señal de la letra portuguesa que no tiene la norma internacional (UIT-R M.1677-1), Á, sigue el n.º 131 del Reglamento Telegráfico de la UIT (Ginebra, 1958). Portugal publicó este reglamento en portugués por el Decreto n.º 43:367 de 1960, con la misma tabla en su n.º 131. La É y las demás letras, las cifras, la puntuación y las duraciones son las de la norma internacional.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "De ellas, el traductor pone en la tabla del portugués la letra portuguesa Á. El n.º 131 da a á y å una sola señal; leída en portugués, `.--.-` es Á.",
                },
                { h: "Letras que no están en la tabla" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ y Ú no tienen señal; se envían sin sus diacríticos y se leen como esas letras. No hemos encontrado señales para ellas en las leyes vigentes de Portugal ni de Brasil.",
                },
                { chart: "sentAs" },
                {
                    p: "El reglamento telegráfico de Brasil de 1901 (Decreto n.º 4.053, art. 138) daba, bajo las letras del código internacional, dos más «en el servicio interior»: ç `-.-..` y ão `..-.-`. Los reglamentos posteriores no las tienen. El reglamento de servicios postales y de telecomunicaciones de 1951 (Decreto n.º 29.151, art. 161; derogado en 1979) enumera las letras de un telegrama de la A a la Z, y hace omitir los acentos de las letras donde el aparato no pueda reproducirlos. El reglamento telegráfico de Portugal de 1922 (Decreto n.º 8:069, art. 195) solo admite las señales autorizadas para el servicio internacional, sin sustituirlas ni modificarlas. Por eso el traductor deja fuera las señales de 1901, y envía la Ç como C y la Ã como A.",
                },
                PLAIN,
                { h: "Fuentes" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Ministerio de Comunicaciones de Portugal, Diário do Governo, 30 de noviembre de 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "N.º 131 (p. 2628) — letras y señales entre los países que las admitan",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Decreto del presidente de Brasil — portal de legislación del Senado Federal. La tabla se leyó en la copia escaneada de «Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901», parte II, p. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Art. 138 — las señales del aparato Morse; «No serviço interior tem mais», ç y ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Ministerio de Comercio y Comunicaciones de Portugal, Diário do Govêrno, serie I, n.º 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Art. 195 (p. 280) — solo las señales autorizadas para el servicio internacional, sin sustituirlas ni modificarlas",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Alemán",
            summary: "Reglamento Telegráfico de la UIT (1958), n.º 131",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales de las letras alemanas que no tiene la norma internacional (UIT-R M.1677-1) —Ä, Ö, Ü y CH— siguen el n.º 131 del Reglamento Telegráfico de la UIT (Ginebra, 1958). Las demás letras, las cifras, la puntuación y las duraciones son las de la norma internacional. No hemos encontrado ninguna tabla de letras morse en las leyes de Alemania.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "De ellas, el traductor pone en la tabla del alemán las letras alemanas Ä, Ö, Ü y CH. La Æ y la Ø se envían con las señales de la Ä y la Ö, que les da el n.º 131, y se leen como Ä y Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Ninguno de los documentos sobre morse que hemos leído tiene una señal para la ß. Las normas oficiales de la ortografía alemana («Amtliches Regelwerk der deutschen Rechtschreibung», 2024), § 25 E2, dicen: si no se dispone de la ß, se escribe ss. El traductor lo sigue: envía la ß como dos s y, al pasar a texto, la lee como SS. Que se pueda escribir SS en mayúsculas figura en la E3 de las mismas normas.",
                },
                { chart: "sentAs" },
                { h: "Letras que no están en la tabla" },
                {
                    p: "Las letras con diacríticos que no tiene la tabla del alemán, como Á y Ñ, se envían sin sus diacríticos.",
                },
                PLAIN,
                { h: "Fuentes" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Consejo para la Ortografía Alemana (Rat für deutsche Rechtschreibung) — la copia del Ministerio de Educación de Baja Sajonia",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss si no se dispone de la ß; E3, SS en mayúsculas",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Polaco",
            summary: "Ministerio de Correos y Telégrafos de Polonia, orden de 1919",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales de las letras polacas Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż y Ź siguen la orden del Ministerio de Correos y Telégrafos de Polonia de 12 de septiembre de 1919, «Suplemento del alfabeto telegráfico para los aparatos del sistema Morse» (n.º 22515/265/VIII). Al constatar que al alfabeto morse del reglamento telegráfico internacional le faltaban estas nueve letras polacas, lo que deformaba las palabras de los telegramas, la orden hizo usar sus señales en los telegramas interiores. Los telegramas polacos al extranjero debían seguir enviándose con el alfabeto internacional.",
                },
                { chart: "letters" },
                {
                    p: "El manual de telegrafía de W. Jasiński, publicado por la Dirección de Correos y Telégrafos de Varsovia hacia 1929, cita la orden e imprime un «alfabeto polaco-latino de signos telegráficos morse (37)»: las letras internacionales, estas nueve, y CH y Ü, con Ą y Ä, Ę y É, Ó y Ö escritas cada par en un mismo lugar. La tabla del polaco del traductor sigue estas 37: Ä, É y Ö se envían con las señales de Ą, Ę y Ó, y se leen como Ą, Ę y Ó.",
                },
                {
                    p: "Las señales de Ą, Ń y Ó son las de las letras opcionales de la UIT Ä, Ñ y Ö, y la de Ę es la de la É internacional. Ć, Ł, Ś, Ż y Ź tienen señales que no tiene ninguna otra tabla. Por eso, al pasar el morse a texto, elige en «Idioma del código morse» el idioma en que se lee. Las cifras, la puntuación y las duraciones son las de la norma internacional (UIT-R M.1677-1).",
                },
                CH,
                { h: "Letras que no están en la tabla" },
                {
                    p: "Todas las letras polacas tienen señal. Las letras con diacríticos de otros idiomas que no tiene la tabla del polaco, como Á y Ñ, se envían sin sus diacríticos.",
                },
                PLAIN,
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Ministerio de Correos y Telégrafos de Polonia, 12 de septiembre de 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 n.º 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Punto 4 (p. 7) — las señales de las nueve letras, para el tráfico interior",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Dirección de Correos y Telégrafos de Varsovia, hacia 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "p. 7, la orden de 1919; p. 9, «Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)»",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Neerlandés",
            summary: "Reglamento Telegráfico de la UIT (1958), n.º 131",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales de las letras neerlandesas que no tiene la norma internacional (UIT-R M.1677-1) —Ä, Ö y Ü— siguen el n.º 131 del Reglamento Telegráfico de la UIT (Ginebra, 1958). Los Países Bajos publicaron este reglamento, en el original francés y en una traducción neerlandesa, en su Colección de Tratados (Tractatenblad) 1959 n.º 190, con la misma tabla en el n.º 131. La É y las demás letras, las cifras, la puntuación y las duraciones son las de la norma internacional.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "De ellas, el traductor pone Ä, Ö y Ü en la tabla del neerlandés. La Æ y la Ø se envían con las señales de la Ä y la Ö, que les da el n.º 131, y se leen como Ä y Ö.",
                },
                { h: "Letras que no están en la tabla" },
                {
                    p: "Ë e Ï no tienen señal; se envían como E e I, sin sus diacríticos, y se leen como esas letras. Lo mismo ocurre con otras letras acentuadas, como È y Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Fuentes" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Reino de los Países Bajos, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "N.º 131 (p. 211) — el original francés y la traducción neerlandesa",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Sueco",
            summary: "Reglamento Telegráfico de la UIT (1958), n.º 131",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales de las letras suecas Å, Ä y Ö siguen el n.º 131 del Reglamento Telegráfico de la UIT (Ginebra, 1958). La É y las demás letras, las cifras, la puntuación y las duraciones son las de la norma internacional (UIT-R M.1677-1). No hemos encontrado ninguna tabla de letras morse en las leyes de Suecia.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "De ellas, el traductor pone Å, Ä y Ö en la tabla del sueco. El n.º 131 da a á y å una sola señal; leída en sueco, `.--.-` es Å. La Æ y la Ø se envían con las señales de la Ä y la Ö, que les da el n.º 131, y se leen como Ä y Ö.",
                },
                { h: "Letras que no están en la tabla" },
                {
                    p: "Todas las letras suecas tienen señal. Las letras con diacríticos que no tiene la tabla del sueco, como Á y Ü, se envían sin sus diacríticos.",
                },
                PLAIN,
                { h: "Fuentes" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Turco",
            summary:
                "Reglamento Telegráfico de la UIT (1958), n.º 131; módulo del Ministerio de Educación Nacional de Türkiye (2012)",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "Las señales de las letras turcas Ö y Ü siguen el n.º 131 del Reglamento Telegráfico de la UIT (Ginebra, 1958). Türkiye publicó este reglamento en su boletín oficial (Resmî Gazete) n.º 12163, de 29 de noviembre de 1965, en turco junto al texto francés, con la misma tabla en su n.º 131. Las demás letras, las cifras, la puntuación y las duraciones son las de la norma internacional (UIT-R M.1677-1).",
                },
                {
                    p: "La señal de la Ş, `----`, sigue «Mors Kodlu Haberleşme» (Comunicación en código morse, 2012), un módulo para escuelas de formación profesional del Ministerio de Educación Nacional (MEB) de Türkiye. El módulo dice que los países añadieron letras de sus propios alfabetos al alfabeto morse para su tráfico local, y que en Türkiye se añadieron letras como Ş, Ö y Ü. La tabla de su figura 1.2 tiene Ş `----`, Ö `---.` y Ü `..--`. «Haberleşme Teknikleri» (Técnicas de comunicación, 2015), del mismo Ministerio, tiene la misma figura. La figura no dice de dónde procede su tabla. No hemos encontrado ninguna señal para la Ş en las leyes de Türkiye ni en su boletín oficial.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "De ellas, el traductor pone Ö y Ü en la tabla del turco. La Ø se envía con la señal de la Ö, que le da el n.º 131, y se lee como Ö.",
                },
                {
                    p: "`----` es la señal de la CH en el n.º 131, y la tabla del boletín oficial de Türkiye la tiene como ch. El turco no escribe ch. Leída en turco, `----` es Ş.",
                },
                { h: "Letras que no están en la tabla" },
                {
                    p: "Ç y Ğ no tienen señal; se envían como C y G, sin sus diacríticos, y se leen como esas letras. La tabla del Ministerio tampoco tiene ninguna línea para Ç, Ğ ni İ. La ı sin punto se envía con la señal de la I, `..`. En turco, la mayúscula de ı es I y la de i es İ; las dos se envían como `..` y se leen como I. Es una decisión propia del traductor.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Fuentes" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Boletín oficial de Türkiye — el decreto (Kararname) que aprueba el Reglamento Telegráfico y el Reglamento Telefónico anexos al Convenio Internacional de Telecomunicaciones",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "N.º 131 (p. 11) — letras y señales entre los países que las admitan, en turco junto al texto francés",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Ministerio de Educación Nacional de Türkiye (Millî Eğitim Bakanlığı), Ankara, 2012 — módulo para escuelas de formación profesional",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "p. 5, «ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir»; p. 6, figura 1.2 «Mors alfabesi»",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Ministerio de Educación Nacional de Türkiye (Millî Eğitim Bakanlığı), Ankara, 2015 — módulo para escuelas de formación profesional",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Figura 2.2 «Mors alfabesi» — la misma tabla",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Vietnamita",
            summary:
                "Ortografía telegráfica — Decreto n.º 44-CP (1961) del Consejo de Gobierno de Vietnam, artículo 30",
            blocks: [
                { h: "En qué se basa" },
                {
                    p: "No hemos encontrado ningún documento que fije una tabla morse para el vietnamita. Los reglamentos telegráficos de Vietnam hacían que un telegrama que no escribe sus diacríticos deletreara las letras con diacríticos y los signos de tono con las letras de la A a la Z. El traductor llama a esa forma de escribir ortografía telegráfica. Escribe las letras vietnamitas en ortografía telegráfica y las envía con las señales de la norma internacional (UIT-R M.1677-1). Las letras, las cifras, la puntuación y las duraciones son las de la norma internacional.",
                },
                {
                    p: "La ortografía es la del artículo 30 del reglamento de explotación y uso del telégrafo y el teléfono, promulgado por el Decreto n.º 44-CP, de 24 de abril de 1961, del Consejo de Gobierno (Hội đồng Chính phủ) de Vietnam. El artículo hace que un telegrama escrito en vietnamita lleve sus diacríticos claramente, o bien use las letras de abajo en lugar de los diacríticos.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Como la đ se escribe D, una d sin diacrítico se escribe Z. Ư es W y ơ es OW, pero las dos juntas, ươ, son WO. Así, Việt Nam se envía como VIEETJ NAM, Đức como DWCS, du lịch como ZU LICHJ y người como NGWOIF.",
                },
                { h: "El reglamento hoy" },
                {
                    p: "Este reglamento fue sustituido por el del Decreto n.º 94-CP (1973). El artículo 32 del nuevo solo dice que un telegrama en vietnamita debe llevar diacríticos o usar letras en lugar de ellos, y no da las letras. El traductor leyó ambos decretos tal como los transcribe una base de datos jurídica privada; no hemos encontrado una imagen del boletín oficial. Tampoco hemos encontrado ninguna norma vigente que fije esta ortografía: es como se enviaba el texto en la época del telégrafo, no una norma vigente.",
                },
                { h: "Lo que decidió el traductor" },
                {
                    p: "Lo que el reglamento no dice lo decidió el traductor.",
                },
                {
                    list: [
                        "Dónde va la letra de un signo de tono — el reglamento solo dice que una letra sustituye a un signo de tono, no dónde se pone la letra. El traductor la pone al final de la palabra: las letras de la palabra siguen en el orden en que se escriben, y la letra del tono va después (Hoàng como HOANGF). En las palabras unidas por guiones, va al final de cada parte (Tổng-chủ-giáo como TOONGR-CHUR-GIAOS).",
                        "Texto con palabras de otro idioma — el reglamento habla de un telegrama escrito en vietnamita y no dice qué se hace con las palabras de otro idioma. Si un texto no tiene ningún diacrítico vietnamita, el traductor entiende que no hay nada que deletrear y lo envía tal como está escrito, con su d como D (radio como RADIO). Si tiene aunque sea uno, el traductor toma el texto como vietnamita y envía toda d como Z, también en una palabra de otro idioma (đài radio como DAIF RAZIO).",
                        "Todo texto que se pasa a morse — el reglamento trata de los telegramas. Usar su ortografía para todo texto que se pasa a morse es una decisión propia del traductor.",
                    ],
                },
                {
                    p: "Al pasar a texto, el morse se lee como las letras de la ortografía: `...- .. . . - .---` es VIEETJ. No hemos encontrado ningún documento que fije reglas para volver de la ortografía a las letras con diacríticos. Si OO es Ô o dos letras O, y si una S al final de una palabra es un tono o una letra, solo se sabe conociendo la palabra, así que el traductor no lo deshace.",
                },
                {
                    p: "Las letras se escriben en ortografía telegráfica cuando el «Idioma del código morse» es vietnamita. Leídas en otro idioma, las letras vietnamitas van sin sus diacríticos (Việt como VIET). En vietnamita, É es E con el tono sắc, así que se envía como E y una S al final de la palabra, no como la É `..-..` de la norma internacional. Una letra con un diacrítico que el vietnamita no escribe (Ñ, Ü) se envía sin el diacrítico.",
                },
                {
                    p: "El traductor toma una secuencia de letras latinas como una palabra. Donde las palabras no se escriben separadas y una tiene dos signos de tono, las dos letras van al final, en orden (Hànội como HANOOIFJ).",
                },
                { h: "Fuentes" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Consejo de Gobierno (Hội đồng Chính phủ) de la República Democrática de Vietnam; sustituido en 1973 — según la transcripción de la base de datos jurídica privada caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artículo 30 del reglamento — las letras que se usan en lugar de los diacríticos",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Consejo de Gobierno (Hội đồng Chính phủ) de la República Democrática de Vietnam — según la transcripción de la base de datos jurídica privada caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artículo 2 — sustituye el reglamento de 1961; artículo 32 del reglamento telegráfico, «phải đánh dấu hoặc dùng chữ cái thay dấu»",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Letras",
        figures: "Cifras",
        marks: "Signos de puntuación y otros signos",
        signals: "Señales",
        consonants: "Consonantes",
        vowels: "Vocales",
        joined: "Letras que se envían como las letras que las forman",
        kana: "Kana",
        voiced: "Kana que se envían con ゛ o ゜",
        sentAs: "Letras que no están en la tabla, enviadas como otra",
        tones: "Signos de tono",
        signs: "Signos",
    },
    signals: {
        understood: "Comprendido",
        error: "Error",
        invitationToTransmit: "Invitación a transmitir",
        wait: "Espera",
        endOfWork: "Fin de trabajo",
        starting: "Señal de comienzo",
    },
    code: "Señal",
    sameAs: "En el código internacional",
    madeOf: "Se envía como",
};
