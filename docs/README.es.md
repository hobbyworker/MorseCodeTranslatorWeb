<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icono de la app"></p>

<h1 align="center">Morse Code Translator para la web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/es/services/morse-code-translator/">Sitio web</a> · <a href="https://hobbyworker.me/es/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <b>Español (España)</b> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web que convierte texto en código morse y código morse de nuevo en texto, lo reproduce como sonido, guarda
el sonido en un archivo WAV y lee código morse desde unas teclas, un manipulador telegráfico que se mantiene pulsado, un
archivo de audio o el micrófono. Además del código internacional, escribe y lee el código morse de 16 idiomas más
—coreano, japonés, chino (dos libros de códigos), ruso, árabe, tailandés, vietnamita y ocho idiomas de alfabeto latino—,
cada uno a partir de la tabla de una norma, un reglamento o un manual, que se cita en la herramienta y
[más abajo](#idiomas-del-código-morse-y-sus-fuentes). Todo ocurre en el navegador: lo que se escribe, los archivos de
audio elegidos y lo que oye el micrófono no se envían nunca a ningún sitio.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator en la pestaña Translate: «KOREA 한국» en el cuadro de texto y su código morse en el cuadro de código morse, con la señal de inicio -.-.- antes de las letras latinas y otra vez antes del hangul. Debajo del cuadro de texto, el idioma del código morse (Morse code language), 한국어 (coreano), y su fuente, el anexo 1 del reglamento de Corea sobre el funcionamiento de las estaciones de radio; debajo del cuadro de código morse, Notation, Play, WAV y la velocidad de reproducción. Más abajo, las formas de introducir código morse —Keys, Telegraph key, Audio file, Microphone— con las teclas: punto, raya, espacio entre letras, espacio entre sílabas, espacio entre palabras y retroceso">
  </picture>
</p>

| Escrito       | Idioma del código morse         | Código morse                                                  | Leído de vuelta |
| ------------- | ------------------------------- | ------------------------------------------------------------- | --------------- |
| SOS           | Internacional (alfabeto latino) | `... --- ...`                                                 | SOS             |
| Hello, world! | Internacional (alfabeto latino) | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#   |
| 안녕하세요    | Coreano                         | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요      |
| KOREA 한국    | Coreano                         | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국      |
| こんにちは    | Japonés                         | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ      |
| NHKテレビ     | Japonés                         | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ       |
| Привет        | Ruso                            | `.--. .-. .. .-- . -`                                         | ПРИВЕТ          |
| مرحبا         | Árabe                           | `-- .-. .... -... .-`                                         | مرحبا           |
| สวัสดี          | Tailandés                       | `... .-- .--.- ... -.. ..`                                    | สวัสดี            |
| 电报          | Chino (simplificado)            | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报            |
| 電報          | Chino (tradicional)             | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報            |
| Tiếng Việt    | Vietnamita                      | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ  |
| Größe         | Alemán                          | `--. .-. ---. ... ... .`                                      | GRÖSSE          |
| Ñandú         | Español                         | `--.-- .- -. -.. ..-`                                         | ÑANDU           |
| Łódź          | Polaco                          | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ            |
| Şeker         | Turco                           | `---- . -.- . .-.`                                            | ŞEKER           |

- **En los dos sentidos**: un cuadro de texto y un cuadro de código morse; escribe en cualquiera de los dos y el otro lo
  sigue al instante. Un carácter sin señal aparece como `#` en el cuadro de código morse (el `!` de arriba), y una señal
  que no es ningún carácter aparece como `#` en el cuadro de texto. El texto pasa a morse carácter a carácter, cada uno
  según la tabla en la que está, así que también pasa el texto que mezcla sistemas de escritura.
- **Sonido**: **Play** (reproducir) hace sonar el cuadro de código morse como un tono de 600 Hz a la velocidad de
  reproducción (de 5 a 40 palabras por minuto; 20 al principio). **WAV** (Download WAV) guarda el mismo sonido como
  `morse-code.wav`: PCM de 16 bits, un canal, 8000 Hz, con 0,2 segundos de silencio antes y después. La herramienta
  calcula ella misma las muestras, así que el archivo es el mismo en todos los navegadores.
- **Keys** (teclas): teclas bajo los cuadros que introducen código morse. **What the keys hold** (qué llevan las
  teclas): **Dot and dash** (punto y raya, con los espacios y un retroceso), **Per character** (por carácter: una tecla
  para cada carácter del idioma del código morse, con su señal) o **Both** (ambos). El coreano añade un espacio entre
  sílabas. Con Per character, los idiomas que tienen señal de cambio tienen una tecla para ella: **Hangul/Latin**,
  **To Latin**, **To kana**, **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** (manipulador telegráfico): una tecla grande que suena mientras se mantiene pulsada; una pulsación
  corta es un punto y una larga, una raya. Una vez seleccionada, también funciona la barra espaciadora. Lee a la
  velocidad de tu mano (**Follow the hand**, empezando por 12 palabras por minuto) o a una velocidad fija
  (**Set speed**), independiente de la velocidad de reproducción.
- **Audio file** (archivo de audio): elige una grabación de código morse; la herramienta encuentra por sí misma el tono
  (entre 200 y 3000 Hz) y la velocidad, a partir de toda la grabación, e indica lo que ha leído
  («Read at 600 Hz, 20 words a minute.»). Lee cualquier sonido que el navegador pueda abrir; Chrome ha abierto WAV, MP3,
  M4A (AAC), Ogg (Opus) y FLAC. Un archivo guardado por la herramienta se lee de vuelta tal como era, de 5 a 40 palabras
  por minuto.
- **Microphone** (micrófono): lo que oye el micrófono entra en el cuadro de código morse a medida que llega. Lee a la
  velocidad que encuentra (**Follow the sender**) o a una velocidad fija (**Set speed**; 20 palabras por minuto al
  principio): como lo oye a medida que llega, no puede esperar a tener el mensaje entero para encontrar la velocidad,
  como sí puede hacerlo un archivo, y por debajo de 10 palabras por minuto el seguimiento lee mal las primeras letras.
  La escucha se detiene cuando se reproduce sonido, y la reproducción se detiene cuando empieza la escucha.
- **Morse code language** (idioma del código morse): debajo del cuadro de texto; la tabla con la que se lee de vuelta el
  código morse, ya que una señal no dice nada de la escritura en la que se envió: `.-` es A en el código internacional,
  ㅗ en coreano, イ en japonés, А en ruso, ا en árabe y า en tailandés. Empieza siendo el idioma de la página cuando hay
  una tabla para él y, si no, el código internacional; cuando escribes un texto que el idioma elegido no puede leer de
  vuelta, cambia al idioma que sí puede. La línea de debajo cita la fuente de la tabla y abre su página de la guía.
- **Disposición y notación** (**Layout**, **Notation**): los dos cuadros uno al lado del otro o uno encima del otro,
  cualquiera de los dos primero; puntos y rayas escritos `.` `-` o `·` `−`. Los dos cuadros tienen la misma altura y
  mantienen su final a la vista a medida que entra código morse.
- **Guide** (guía): la segunda pestaña; una página por idioma, con lo que sigue su tabla, la tabla dibujada a partir de
  la misma tabla que usa la herramienta, lo que ha decidido la herramienta donde ningún documento lo dice, y las
  fuentes.

<p align="center"><img src="../.github/keys.png" width="720" alt="La pestaña Translate con «NHKテレビ» en el cuadro de texto, el idioma del código morse 日本語 (japonés) y What the keys hold en Per character: teclas para las cifras, los kana en el orden de la tabla gojūon, las marcas sonora y semisonora y los signos de puntuación, cada una con su señal debajo; después, To Latin, Word space y retroceso"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="La pestaña Guide abierta en el japonés: la lista de idiomas a la izquierda, cada uno con su fuente debajo; a la derecha, lo que sigue la tabla —la tabla anexa 1 del Reglamento de operación de las estaciones de radio de Japón— y el cuadro de los kana, cada uno con su señal y la letra internacional que tiene la misma señal"></p>

La interfaz de la herramienta y su guía están en 22 idiomas y siguen el idioma de la página en la que están; en los
demás idiomas se muestran en inglés. Sus colores siguen el ajuste claro u oscuro del dispositivo, o el de la propia
página cuando esta se lo pasa.

El código fuente de este repositorio tiene licencia MIT. Los números de los dos libros de códigos chinos de
`src/data/codebook-tables.ts` son datos tomados de la Unicode Han Database (Unicode License v3) y de las tablas de
correspondencia de CNS 11643 (Open Government Data License, versión 1.0); consulta
[`licenses/data.txt`](../licenses/data.txt). El icono de arriba se muestra solo como referencia: no está cubierto por la
licencia MIT, sino por CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), y las compilaciones
de este repositorio no lo incluyen.

## Idiomas del código morse y sus fuentes

Cada tabla que usa la herramienta está tomada de un documento —una norma, una ley o un reglamento, o un manual— leído en
el original; ninguna señal se ha escrito de memoria. Donde los documentos no dicen cómo hacer algo (cómo enviar una
letra que falta en una tabla, cómo cambiar entre dos tablas en un mismo texto), decide la herramienta, y su guía dice
que lo ha hecho. La guía de la herramienta tiene una página por idioma con las mismas fuentes y las tablas completas.

| Idioma del código morse                       | Tabla                                                                                                      | Cambio a letras latinas y vuelta       |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Internacional (alfabeto latino)               | Recomendación UIT-R M.1677-1 (2009)                                                                        | —                                      |
| Coreano                                       | 「무선국의 운용 등에 관한 규정」 (República de Corea), anexo 1                                             | `-.-.-` en los dos sentidos            |
| Japonés                                       | 「無線局運用規則」 (Japón), tabla anexa 1, 和文                                                            | ラタ `...-.` y ホレ `-..---`           |
| Chino (simplificado)                          | Números de cuatro cifras de 「标准电码本（修订本）」 (1983)                                                | — (las cifras son las internacionales) |
| Chino (tradicional)                           | Números de cuatro cifras de 「電碼新編」 (1976)                                                            | — (las cifras son las internacionales) |
| Ruso                                          | Ministerio de Aviación Civil de la URSS, guía de telecomunicaciones aeronáuticas internacionales (1974)    | `-.-.-` en los dos sentidos            |
| Árabe                                         | Departamento de Guerra de EE. UU., TM 11-459 (1943), apéndice VII                                          | `-.-.-` en los dos sentidos            |
| Tailandés                                     | Armada Real Tailandesa, manual de procedimientos de comunicaciones navales (2012), 203.2                   | EG EG y ท ท                            |
| Vietnamita                                    | Ortografía telegráfica del Decreto n.º 44-CP (1961), artículo 30, enviada en código internacional          | —                                      |
| Español, portugués, alemán, neerlandés, sueco | Reglamento Telegráfico de la UIT (Ginebra, 1958), n.º 131                                                  | —                                      |
| Turco                                         | Reglamento Telegráfico de la UIT (1958), n.º 131, y el módulo del Ministerio de Educación Nacional (2012)  | —                                      |
| Polaco                                        | Ministerio de Correos y Telégrafos de Polonia, orden del 12 de septiembre de 1919                          | —                                      |
| Francés                                       | Ministerio de Asuntos Militares de Polonia, instrucción sobre el envío y la recepción de morse (1928), § 6 | —                                      |

### Tiempos, velocidad y escritura

- **Tiempos**: las duraciones de la Recomendación UIT-R M.1677-1, sección 2: una raya dura tres puntos; el espacio entre
  las partes de una letra es de un punto, entre letras de tres y entre palabras de siete. El sonido se reproduce con
  estas duraciones, y el archivo de audio, el micrófono y el manipulador telegráfico se leen con las mismas
  proporciones.
- **Velocidad**: la Recomendación no fija ninguna. «Palabras por minuto» cuenta cuántas veces por minuto se enviaría la
  palabra PARIS: PARIS dura 50 puntos con el espacio que la sigue, así que a 20 palabras por minuto un punto dura
  60 milisegundos.
- **Escritura**: la Recomendación no dice cómo se escribe el morse. La herramienta escribe un punto como `.` y una raya
  como `-` (o `·` `−`), un espacio entre letras y `/` entre palabras. En el cuadro de código morse también acepta puntos
  escritos `·` o `•`, rayas escritas `−`, `–` o `_`, y palabras separadas por `|` o por tres espacios o más.

### Internacional (alfabeto latino)

- **Tabla**: las letras, cifras, signos de puntuación y señales de la Recomendación UIT-R M.1677-1, sección 1.1, y nada
  que no esté en ella. El signo de multiplicación × se envía como X (3.2), y la «invitación a transmitir» es la señal de
  K; ambos se leen de vuelta como la letra.
- **Decidido por la herramienta**: un carácter que no está en la Recomendación (`!` `&` `$` `;` `%` y otros) se
  convierte en `#`. Una letra latina con signos que la Recomendación no tiene (à, ç, ñ, ö y otras) se envía sin ellos: ß
  como ss (§ 25 E2 de las normas oficiales de la ortografía alemana), đ como d, œ como o y e. Una letra que es una letra
  propia y no una letra con un signo encima, como Ł, cambia el idioma del código morse a uno que la tenga.
- **Fuente**:
  [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), Unión
  Internacional de Telecomunicaciones (UIT), octubre de 2009: 1.1, letras, cifras, signos de puntuación y señales; 2,
  tiempos; 3.2, el signo de multiplicación.

### Coreano

- **Tabla**: el anexo 1 de 「무선국의 운용 등에 관한 규정」 (Reglamento sobre el funcionamiento de las estaciones de
  radio, una notificación de la Oficina Central de Gestión de Radio de Corea), «1. Código morse para radiotelegrafía —
  A. Coreano»: 14 consonantes y 12 vocales. Cada una es la señal de una letra latina del código internacional (`.-` es A
  allí y ㅗ aquí). Las cifras y los signos de puntuación son los internacionales.
- **Decidido por la herramienta**
  - La tabla no tiene señal para las consonantes dobles ㄲ ㄸ ㅃ ㅆ ㅉ ni para las vocales ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ;
    la Ortografía coreana, artículo 4, nota 1, las enumera como letras «escritas combinando dos o más letras». Cada una
    se envía como las letras que la forman, en el orden de escritura (ㅙ como ㅗ ㅐ), y lo mismo un grupo consonántico
    final (ㄳ ㄺ …).
  - El reglamento no fija el espacio entre sílabas. La edición coreana de «Ethics and Operating Procedures for the Radio
    Amateur», de la IARU, indica cinco puntos entre caracteres hangul; la herramienta deja tres puntos entre letras,
    cinco entre sílabas y siete entre palabras, y escribe las sílabas separadas por dos espacios. El morse sin espacios
    entre sílabas se junta en sílabas como lo hace un teclado coreano, así que una consonante doble puede salir de otra
    forma (`-.- . .-- .-- .` es 아빠 o 압바).
  - Donde el texto cambia entre el hangul y las letras latinas, se envía la señal de inicio `-.-.-` —la señal de inicio
    del código internacional y la «señal para iniciar la comunicación» (통신개시의 신호) del reglamento, que no es
    ningún carácter de ninguna de las dos tablas—, y la lectura cambia en ella. Es una forma propia de la herramienta,
    no una señal que el reglamento fije para esto.
- **Fuentes**
  - [무선국의 운용 등에 관한 규정 (Reglamento sobre el funcionamiento de las estaciones de radio)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정),
    Oficina Central de Gestión de Radio, República de Corea — Centro de Información Legislativa de Corea: anexo 1,
    «1. Código morse para radiotelegrafía», A. Coreano; la «señal para iniciar la comunicación» entre sus signos.
  - [한글 맞춤법 (Ortografía coreana)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    notificación 2017-12 del Ministerio de Cultura, Deportes y Turismo — Instituto Nacional de la Lengua Coreana:
    artículo 4, nota 1.
  - [아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, edición coreana)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    Unión Internacional de Radioaficionados (IARU): página 25, la nota del traductor sobre el espacio entre caracteres
    hangul.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: la señal de inicio;
    cifras y signos de puntuación.

### Japonés

- **Tabla**: la tabla anexa 1 de 「無線局運用規則」 (Reglamento de operación de las estaciones de radio), «1 和文», y
  sus notas. Las cifras y los signos de puntuación que faltan en la tabla son los internacionales.
- **Decidido por la herramienta**
  - Los kana sonoros y semisonoros se envían como el kana y ゛ o ゜, y se unen al leerse de vuelta (ガ es カ y ゛). El
    hiragana se envía como katakana, los kana pequeños como grandes y los de ancho medio como de ancho completo:
    がっこう se lee de vuelta como ガツコウ. Las cifras kanji 一 a 〇 se envían como 1 a 0 y se leen de vuelta como
    1 a 0. Los kanji, 。 y 「 no están en la tabla y se convierten en `#`.
  - Cuando el texto pasa de kana a letras latinas se envía ラタ `...-.`, y al volver, ホレ `-..---`: abreviaturas solo
    para uso nacional de la tabla anexa 2 del mismo Reglamento. Usarlas dentro de un texto para cambiar de tabla es una
    forma propia de la herramienta, que no añade ラタ al final de un mensaje. El 「和欧文切替符号」 ツツ del Reglamento
    tal como se promulgó (1950) ya no está en él y no se usa.
  - Las teclas de los kana siguen el orden de la tabla gojūon, aunque el Reglamento los enumera en el orden iroha.
- **Fuentes**
  - [無線局運用規則 (Reglamento de operación de las estaciones de radio)](https://laws.e-gov.go.jp/law/325M50080000017),
    Reglamento n.º 17 de 1950 de la Comisión de Regulación de Radio — e-Gov Law Search: artículo 12; tabla anexa 1,
    «1 和文» y sus notas; tabla anexa 2, «2 (2) abreviaturas solo para uso nacional», ホレ y ラタ; artículo 29,
    apartado 3.
  - [官報 号外第126号 (Boletín Oficial, número extraordinario 126, 30 de noviembre de 1950)](https://dl.ndl.go.jp/pid/2963714/1/33),
    Oficina de Impresión del Ministerio de Hacienda — Colecciones Digitales de la Biblioteca Nacional de la Dieta: el
    Reglamento tal como se promulgó, con el 「和欧文切替符号」 ツツ en la tabla anexa 2 (p. 42); la tabla 和文
    (pp. 32–33) es la misma que la actual.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Consorcio Unicode: 30AC KATAKANA LETTER GA, descompuesto como 30AB (カ) y 3099 (la marca sonora).

### Chino (simplificado y tradicional)

- **Tabla**: un sinograma se envía como las cuatro cifras de su número en un libro de códigos telegráficos, como una
  palabra aparte: los telegramas con origen o destino en China podían escribirse en grupos de cuatro cifras (Reglamento
  Telegráfico de la UIT, 1958, n.º 142). Hay dos libros y, por tanto, dos idiomas: **Chino (simplificado)** lee
  「标准电码本（修订本）」 (人民邮电出版社, 1983; 7078 caracteres), y **Chino (tradicional)**, 「電碼新編」 (1976;
  9026 caracteres). Una página en `zh-hans` empieza con el primero, y una página en `zh-hant`, con el segundo.
- **De dónde salen los números**: las propiedades kMainlandTelegraph y kTaiwanTelegraph de la Unicode Han Database:
  propiedades provisionales (Provisional), derivadas de una tabla de conversión de 1984 y corregidas con los dos libros
  en 2018. 61 casillas de 電碼新編 se leen con la forma que tienen hoy en ellas las tablas de correspondencia de
  CNS 11643 (爲 como 為); la forma impresa se envía con el mismo número. La tabla la genera `scripts/make-codebooks.mjs`
  y no se escribe a mano.
- **Decidido por la herramienta**
  - Las letras latinas, las cifras y los signos de puntuación son los internacionales. 。 se envía como punto, 、 como
    coma y 「」『』 como comillas. No se usan las señales de tres letras de los libros, sus números para los caracteres
    que no son sinogramas ni las cifras abreviadas de la UIT.
  - Un carácter que no está en el libro se convierte en `#`; las formas simplificadas y las tradicionales no se cambian
    unas por otras: escribir un texto que el otro libro lee mejor cambia el idioma a ese.
  - Al leerse de vuelta, una palabra formada solo por cuatro cifras es el carácter del libro para ese número, y los
    sinogramas se escriben juntos. Un número de cuatro cifras en el texto también se lee de vuelta como un carácter.
  - Los sinogramas también son letras del japonés y del coreano: cuando el idioma del código morse es el japonés o el
    coreano, o el texto tiene kana o hangul, los sinogramas no se numeran (`#`). En otro idioma, escribir sinogramas
    cambia el idioma al chino.
  - Los dos libros son un archivo aparte de unos 60 kB, que se carga la primera vez que se elige un idioma chino, se
    escriben sinogramas o se abre una página china de la guía; hasta entonces, un sinograma aparece como `#`.
- **Fuentes**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    UIT, 1959 — Biblioteca y Archivos de la UIT: artículo 19, n.º 142, grupos de cuatro cifras en los telegramas con
    origen o destino en China; artículo 16, n.os 124–126, las cifras y las señales de cifras abreviadas.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Consorcio Unicode, 2026: kMainlandTelegraph y kTaiwanTelegraph, el número de cada carácter.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Consorcio
    Unicode, 2026: la descripción de ambas propiedades —Provisional, derivadas de una tabla de conversión de
    1984 (漢字電報コード変換表)—.
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    documento L2/18-096 del Comité Técnico de Unicode, 2018, y
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    los valores corregidos con los libros, con imágenes de sus páginas.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编,
    人民邮电出版社, 1983 — el registro de catálogo de la Biblioteca Nacional de la Dieta de Japón.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部
    (Ministerio de Asuntos Digitales), 2026 — datos abiertos con la Open Government Data License, versión 1.0: las
    formas que se escriben hoy en las casillas 0000–7902.

### Ruso

- **Tabla**: las 31 letras rusas de 「Методические указания по вопросам международной авиационной электросвязи」 (1974),
  del Ministerio de Aviación Civil de la URSS, apéndice 4. No se ha encontrado ninguna tabla del morse cirílico en las
  leyes vigentes de Rusia: las reglas del radiodeporte del Ministerio de Deporte (2022) definen el código morse como la
  UIT-R M.1677-1 y no dan ninguna tabla para el cirílico. Las cifras y los signos de puntuación son los internacionales;
  los signos de puntuación que la guía marca como «usados solo en la URSS» (el punto `......`, la coma `.-.-.-` y otros)
  no se usan, ya que las reglas actuales definen el morse como el código internacional.
- **Decidido por la herramienta**
  - Ъ no está en la guía: es `.--.-.`, como lo dan tanto el manual naval soviético de S. N. Arkhipov (1949) como el
    TM 11-459 (1943) del Departamento de Guerra de EE. UU.; es la @ internacional, que por eso el ruso envía cambiando a
    letras latinas.
  - Ё se envía como Е.
  - Donde el texto cambia entre letras cirílicas y latinas, se envía la señal de inicio `-.-.-`, como en coreano: los
    documentos no dan ninguna señal de cambio.
  - Las teclas siguen el teclado ЙЦУКЕН.
  - La página de la guía de la herramienta cuenta la historia de la tabla desde el decreto de 1856 (Colección completa
    de leyes, n.º 30631) y su tabla.
- **Fuentes**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    Ministerio de Aviación Civil de la URSS, 1974 — copia escaneada en Internet Archive: apéndice 4, «Сигналы
    международного кода Морзе» (p. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349) y
    [отд. 2](https://elib.shpl.ru/ru/nodes/350), Imperio ruso, 1856 — biblioteca electrónica de la Biblioteca Histórica
    Pública Estatal de Rusia: n.º 30631 del 21 de junio de 1856 (p. 366) y su tabla (p. 204).
  - [Правила вида спорта «радиоспорт» (Reglas del radiodeporte)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    orden n.º 230 del Ministerio de Deporte de Rusia, del 28 de marzo de 2022: 1.24, definición del código morse;
    18.1.2.4, tiempos; 18.2.4.29, radiogramas en cirílico.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Departamento de Guerra de EE. UU., 1943 — govinfo.gov: apéndice VII, 2 «Russian Morse characters» (p. 71), Ъ.
  - [Наблюдение и связь на военном корабле (3.ª ed.)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Arkhipov — Editorial Militar del Ministerio de las Fuerzas Armadas de la URSS, 1949 — copia escaneada en
    Internet Archive: apéndice II, «Азбука Морзе» (p. 89), Ъ.

### Árabe

- **Tabla**: no se ha encontrado ninguna tabla publicada por un país árabe ni por la UIT, así que la herramienta lee la
  tabla del TM 11-459 (1943) del Departamento de Guerra de EE. UU., apéndice VII 3: 28 letras y ء. El mismo dibujo se
  imprimió ese mismo año en QST, la revista de la American Radio Relay League, en un artículo que dice que la tabla
  procedía del telegrafista de una oficina de telégrafos del Alto Egipto en 1936: dos impresiones de una sola tabla, no
  dos tablas que se confirmen entre sí. Ocho de sus letras coinciden con un artículo de 1936 sobre el sistema usado en
  Egipto y el Sudán. Las dos impresiones dibujaron la casilla `...-` sin el punto de ض; QST lo corrigió en marzo de
  1943, y la herramienta escribe ض.
- **Decidido por la herramienta**
  - Una letra que no está en la tabla se envía como la letra sobre la que se escribe: ة como ه, أ إ آ ٱ como ا, ؤ como
    و, ئ ى como ي (la ى de la tabla se escribe ي). Las vocales breves y el tatweel ـ no se envían, como dice QST.
  - Las cifras arábigo-índicas y arábigo-índicas orientales se envían como 0–9, y ، ؟ como la coma y el signo de
    interrogación internacionales; ؛ es `#`.
  - Donde el texto cambia entre letras árabes y latinas, se envía `-.-.-`, como en coreano.
  - Las teclas siguen el teclado árabe. El cuadro de texto toma la dirección de la primera letra escrita.
- **Fuentes**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Departamento de Guerra de EE. UU., 1943 — govinfo.gov: apéndice VII, 3 «Arabic Morse characters» (p. 72).
  - [QST, enero de 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League — copia
    escaneada en Internet Archive: W. H. Worrell, «The Arabic Telegraphic Alphabet» (p. 34), y la nota sobre el autor
    (p. 16).
  - [QST, marzo de 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: «Feed Back» (p. 90), el punto que
    falta sobre la letra de ḍ.
  - [Bantu Studies, vol. 10, n.º 1 (marzo de 1936)](https://archive.org/details/african-studies_1936-03_10_1),
    A. N. Tucker, «African Alphabets and the Telegraph Problem» — un artículo de una revista académica: pp. 67–68, ocho
    letras del sistema para enviar árabe en Egipto y el Sudán.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: solo letras latinas,
    cifras y signos de puntuación, incluida su edición árabe.

### Tailandés

- **Tabla**: no se ha encontrado ninguna tabla publicada en una ley tailandesa ni por la NBTC, así que la herramienta
  lee la tabla de 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012), de la Armada Real Tailandesa, 203.2. Donde
  「ตำราวิชาปฏิบัติการสื่อสาร」 (2024), de la Real Fuerza Aérea Tailandesa, y la Enciclopedia Tailandesa para Jóvenes (vol. 7)
  coinciden en contra de ella, la herramienta los sigue: ็ es `---..` (la armada da `.-.-`, la señal de แ), ๆ es `---.-`
  y ฯลฯ es `-.---` (la armada tiene estas dos al revés).
- **Decidido por la herramienta**
  - Las letras de una misma casilla comparten su señal y se leen de vuelta como la primera letra de la casilla (ฆ como
    ค, ไ como ใ). ั้ y ฯลฯ son una señal cada una. ฃ ฅ ๅ, que no están en la tabla, se envían como ข ค า, que suenan
    igual, y ฤา como ฤ y า. Las cifras tailandesas se envían como 0–9. Los caracteres se envían en el orden en que se
    escriben.
  - ๊ tiene la señal de la cifra 7, y ็, la del 8: ๊ se lee como tal solo justo después de una consonante o de una vocal
    escrita encima o debajo, y ็ solo justo después de una consonante; un 7 o un 8 en esas posiciones se envía cambiando
    a letras latinas.
  - Un espacio entre palabras tailandesas se envía como el signo de espacio de la tabla, `.--.--` (2.8.2); `.-..--`, que
    da la fuerza aérea, también se lee como espacio.
  - Donde el texto pasa a letras latinas se envía EG EG, y ท ท donde vuelve (el 2.7 del manual, para los textos de los
    mensajes propios de la armada), separados por el espacio entre letras: `. --. . --.`, `-..-- -..--`. EG EG solo se
    lee como la señal mientras se lee tailandés, y ท ท solo mientras se lee el código internacional. Usarlas en
    cualquier texto es una elección propia de la herramienta.
  - Las teclas de las consonantes van en el orden de ก a ฮ.
- **Fuentes**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Armada Real Tailandesa, Departamento de
    Comunicaciones y Tecnología de la Información Naval, 2012: 203 «สัญญาณมอร์สสากล และสัญญาณมอร์สไทย» (pp. 39–42) — la
    tabla, las cifras, los mensajes mixtos, los tiempos, el signo de espacio.
  - [ยุคแรก (La primera época)](https://www.ncit.navy.mi.th/The-first-era), Armada Real Tailandesa, Departamento de
    Comunicaciones y Tecnología de la Información Naval: el morse tailandés en uso oficial desde el 1 de noviembre de
    1912 (B.E. 2455).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Real Fuerza Aérea Tailandesa, Dirección de Comunicaciones y Electrónica, 2024: «ประมวลสัญญาณมอร์สไทย» (pp. 27–29) —
    las señales de ็, ั้, ๆ, ฯลฯ y el signo de espacio.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Fundación de la Enciclopedia
    Tailandesa para Jóvenes — una enciclopedia hecha por encargo real, no un reglamento ni un manual: «โทรคมนาคม
    (ภาคแรก)», p. 269, la tabla del morse telegráfico tailandés usado por primera vez el 1 de noviembre de 1912 y su
    nota.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: cifras y signos de
    puntuación.

### Vietnamita

- **Tabla**: no hay ninguna tabla morse de las letras vietnamitas. Las letras con signos y los tonos se deletrean con
  las letras A–Z —la ortografía telegráfica del artículo 30 del reglamento promulgado por el Decreto n.º 44-CP (1961)
  del Consejo de Gobierno— y se envían en código internacional: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W, ƯƠ WO; los
  tonos sắc S, huyền F, hỏi R, ngã X, nặng J. El decreto solo se ha leído tal como lo transcribe una base de datos
  jurídica privada, y la guía de la herramienta lo indica.
- **Decidido por la herramienta** (el artículo no lo dice)
  - La letra del tono va al final de la palabra, entendida como una serie de letras latinas seguidas (Hoàng como
    HOANGF); cada parte de una palabra con guion, por separado; dos marcas de tono en una palabra, una detrás de otra
    (Hànội como HANOOIFJ). Việt Nam se envía como VIEETJ NAM, Đức como DWCS, người como NGWOIF.
  - Un texto sin signos vietnamitas se envía tal como está escrito (d como D). Un texto que tenga aunque sea uno se
    envía con todas las d como Z, también las de una palabra de otro idioma mezclada en él.
  - Solo cuando el idioma del código morse es el vietnamita; entonces un signo sobre una vocal se lee como vietnamita (É
    es E y S). En otro idioma, las letras vietnamitas se envían como sus letras sin signos, y un texto vietnamita no
    cambia el idioma.
  - Al leerse de vuelta, la ortografía se queda como está (VIEETJ): ningún documento da una regla para volver a poner
    los signos. Las teclas son las internacionales.
- **Fuentes**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Consejo de Gobierno (Hội đồng Chính phủ), sustituido en 1973 — según la transcripción de la base de datos jurídica
    privada caselaw.vn: artículo 30 del reglamento, las letras que se usan en lugar de los signos.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Consejo de Gobierno — según la transcripción de caselaw.vn: artículo 2, que sustituye el reglamento de 1961;
    artículo 32 del reglamento telegráfico, «phải đánh dấu hoặc dùng chữ cái thay dấu».
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: letras, cifras,
    signos de puntuación y tiempos.

### Idiomas de alfabeto latino

El español, el portugués, el alemán, el neerlandés, el sueco, el polaco, el francés y el turco se leen con el código
internacional y con las letras propias para las que un documento da señales. Sus páginas comparten lo siguiente:

- **Las letras opcionales**: el n.º 131 del Reglamento Telegráfico de la UIT (Ginebra, 1958) permite usarlas «en las
  relaciones entre los países que las acepten»: ä o æ `.-.-`, á o å `.--.-`, ch `----`, ñ `--.--`, ö o ø `---.`, ü
  `..--`. En el reglamento de Bruselas de 1928 figuraban en la tabla de letras; la Recomendación F.1 del CCITT (1980) es
  el documento más reciente de la UIT encontrado que las da; la UIT-R M.1677-1 no tiene ninguna, solo la É. Sus señales
  no son las de ninguna letra internacional, así que se leen de vuelta en el idioma elegido: `---.` es Ö en alemán y Ó
  en polaco.
- **CH**: la c y la h enviadas como una sola señal. La ch del cuadro de texto se envía como c y h (así, la «ch» del
  inglés sigue siendo dos letras), y `----` se lee de vuelta como CH.
- **Las letras que faltan en una tabla** se envían sin sus signos y cuentan como leídas de vuelta: una Ó escrita en
  español se envía como O aunque el polaco tenga una señal para ella, y no cambia el idioma al polaco. Solo una letra
  que es una letra propia y no una letra con un signo (Ł, Æ, Ø) cambia el idioma. Es una elección propia de la
  herramienta; los fundamentos más cercanos son el reglamento telegráfico de Polonia de 1931 (§ 88), el reglamento de
  los servicios postales y de telecomunicaciones de Brasil de 1951 (artículo 161) y el reglamento de la UIT de
  1958 (n.º 89).
- **Teclas**: las letras propias de un idioma están donde las tiene su teclado (la Ü Ö Ä del QWERTZ alemán, el AZERTY
  para el francés, la Ñ española, la Å Ö Ä sueca, la Ü Ş Ö del teclado Q turco); las letras que faltan en su teclado van
  después de la última fila de letras, y el polaco tiene sus nueve letras en una sola fila.
- **Fuentes comunes**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    UIT, 1959 — Biblioteca y Archivos de la UIT: artículo 16, n.º 131 (p. 21); n.º 89 (p. 15), la e acentuada en los
    telégrafos impresores.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Oficina de la Unión Telegráfica Internacional (Berna), 1928: sección A, «Signaux du code Morse» (p. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, «Transmission of accented letters (other than e)» (p. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: las letras a–z y la
    e acentuada; cifras, signos de puntuación y tiempos.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 n.º 36, posición 275 — la base de datos de actos jurídicos del Sejm: § 88, letras latinas con
    signos, sin ellos cuando enviarlos es difícil.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    reglamento de los servicios postales y de telecomunicaciones de Brasil, derogado en 1979 — Presidencia de Brasil:
    artículo 161, las letras de un telegrama son de la A a la Z; se omiten los acentos que el aparato no puede
    reproducir (§ 1).

#### Español

Á Ñ Ü CH, del n.º 131. Í Ó Ú se envían como I O U. ¿ y ¡ no se envían: ninguna tabla los tiene, y el ? o el ! del final
de la frase dice lo mismo (el propio !, que no está en el código internacional, es `#`).

#### Portugués

Á, del n.º 131. No se añaden Ç Ã Õ: el decreto n.º 4.053 de 1901 de Brasil daba señales nacionales para ç y ão, pero su
reglamento de 1951 hacía omitir los acentos, y el de Portugal de 1922 solo permitía las señales del servicio
internacional.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  Ministerio de Comunicaciones de Portugal, Diário do Governo, 30 de noviembre de 1960: n.º 131 (p. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), decreto del
  presidente de Brasil — el portal de legislación del Senado Federal (la tabla se ha leído en la copia escaneada de la
  colección de leyes de 1901, parte II, p. 677): artículo 138, «No serviço interior tem mais», ç y ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), Ministerio de Comercio y
  Comunicaciones de Portugal, Diário do Govêrno: artículo 195 (p. 280), solo las señales autorizadas para el servicio
  internacional.

#### Alemán

Ä Ö Ü CH, del n.º 131; Æ Ø se envían con las señales de Ä Ö y se leen de vuelta como Ä Ö. ß se envía como ss: § 25 E2 de
las normas oficiales de la ortografía alemana, para cuando no se dispone de ß.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Consejo para la Ortografía Alemana — la copia del Ministerio de Educación de Baja Sajonia: § 25 E2 y E3.

#### Neerlandés

Ä Ö Ü, del n.º 131; Æ Ø se envían con las señales de Ä Ö y se leen de vuelta como Ä Ö. Ë Ï se envían como E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Reino de los Países Bajos, 1959: n.º 131 (p. 211), el original francés y la traducción neerlandesa.

#### Sueco

Å Ä Ö, del n.º 131; Æ Ø se envían con las señales de Ä Ö y se leen de vuelta como Ä Ö.

#### Turco

Ö Ü del n.º 131, y Ş `----` de los módulos del Ministerio de Educación Nacional para la formación profesional (2012,
2015): la señal de CH en el n.º 131, que el turco no usa. Ø se envía con la señal de Ö. Ç y Ğ, cuyas señales no se han
encontrado, se envían sin sus signos; ı e İ se envían como I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), boletín oficial de Türkiye:
  n.º 131 (p. 11), en turco junto al texto francés.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Ministerio de Educación Nacional, Ankara, 2012: p. 5, «ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir»; p. 6,
  figura 1.2 «Mors alfabesi».
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  Ministerio de Educación Nacional, Ankara, 2015: figura 2.2 «Mors alfabesi», la misma tabla.

#### Polaco

Las nueve letras de la orden de 1919 del Ministerio de Correos y Telégrafos (Ą Ć Ę Ł Ń Ó Ś Ź Ż), con CH y Ü como en las
37 señales del manual de la Dirección de Correos y Telégrafos (hacia 1929); Ä É Ö comparten las casillas de Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  Ministerio de Correos y Telégrafos de Polonia, 12 de septiembre de 1919 — Dziennik Urzędowy Ministerstwa Poczt i
  Telegrafów 1919 n.º 14, Polona: posición 4 (p. 7), las señales de las nueve letras, para el tráfico nacional.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Dirección de Correos y Telégrafos de Varsovia, hacia 1929 — Polona: p. 7, la orden de 1919; p. 9, el
  alfabeto polaco-latino de 37 señales.

#### Francés

No se ha encontrado ningún documento publicado en Francia que dé señales para à y ç, así que la herramienta lee el
«Alfabet francuski» de la instrucción sobre el envío y la recepción de morse (1928) del Ministerio de Asuntos Militares
de Polonia, § 6: À Ç É —lo mismo que dos manuales de un editor militar francés— y Ü CH del n.º 131. Â, que la
instrucción pone en la casilla de À, se envía con su señal, y È Ê con la de É; al leerse de vuelta, una casilla es su
primera letra (TRÈS se lee de vuelta como TRÉS). Ë Î Ï Ô Ù Û Ÿ se envían sin sus signos, y Œ como OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  Ministerio de Asuntos Militares de Polonia, Varsovia, 1928 — Polona: § 6 «Znaki Morse'a wg. kolejności alfabetycznej»
  (pp. 6–7), la columna «Alfabet francuski».
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — copia escaneada en Internet Archive: «Suppléments. I. Signaux
  Morse» (p. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert y Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — copia escaneada en Internet Archive: «4° Lettres
  avec accent ou signe» (p. 5), ä, à, ç, é, ö, ü.

### Idiomas leídos con el código internacional

- **Italiano e indonesio**: no se ha encontrado ningún documento que dé señales para sus letras con signos; se leen con
  el código internacional, y sus letras se envían sin signos.
- **Hindi**: el servicio de telégrafos de la India introdujo el trabajo en morse hindi a partir de 1949, pero no se ha
  encontrado ninguna tabla publicada por él; la única tabla encontrada está en un artículo de un lingüista
  (A. R. Kelkar, 1969), sin ninguna regla para leerla de vuelta. El hindi se lee con el código internacional.

## Pruébalo

Morse Code Translator funciona en [hobbyworker.me](https://hobbyworker.me/es/services/morse-code-translator/).

## Requisitos

- Un navegador actual: Chrome o Edge 123 o posterior, Safari 17.5 o posterior, Firefox 125 o posterior, las primeras
  versiones con todo lo que usa la herramienta (`light-dark()` de CSS, `Intl.Segmenter`), según los datos de
  compatibilidad de MDN. Se ha probado en Chrome en macOS.
- El sonido se genera con la Web Audio API y solo empieza a partir de una pulsación, como exigen los navegadores.
- El micrófono necesita una página segura (HTTPS, o `localhost`) y el permiso del visitante; dentro de un `<iframe>`, el
  marco tiene que permitirlo (`allow="microphone"`). Lee el sonido con un `AudioWorklet` cargado desde una dirección
  `blob:`.
- No se conecta a ningún sitio: la herramienta no hace ninguna petición aparte de cargar sus propios archivos —el módulo
  y sus fragmentos, de la carpeta en la que está el módulo—. Una Content Security Policy tiene que permitir esos
  archivos y el worklet del micrófono (`script-src 'self' blob:`) y los estilos que el elemento pone en su propio shadow
  root (`style-src 'unsafe-inline'`).

## Compilación

```sh
npm install
npm run dev     # la página de demostración en el puerto 5198, con selectores de idioma, tema y anchura
npm test        # pruebas unitarias (Vitest)
npm run check   # formato, tipos y la comprobación de que todos los import apuntan hacia dentro
npm run build   # dist/morse-code-translator.js, sus fragmentos y THIRD_PARTY_LICENSES.txt
```

La compilación y las pruebas se han comprobado con Node.js 24.

`dist/morse-code-translator.js` es un módulo ES que incluye Svelte y registra `<morse-code-translator>` al cargarse.
Junto a él están los archivos que carga cuando hacen falta: los textos y la guía de cada idioma
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) y los dos libros de códigos chinos
(`morse-code-translator-codebook-tables-….js`). Mantenlos en una misma carpeta y distribuye `THIRD_PARTY_LICENSES.txt`
con ellos.

Los libros de códigos de `src/data/codebook-tables.ts` se generan, no se escriben:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` los vuelve a escribir a partir de `Unihan_OtherMappings.txt` (en
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) y de las tablas de correspondencia de
CNS 11643 ([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Uso

1. **Translate**, la primera pestaña: escribe en el cuadro **Text** y el código morse aparece en el cuadro
   **Morse code**, o pon código morse en su cuadro y aparece el texto.
2. Debajo del cuadro de texto, **Morse code language** indica con qué tabla se lee de vuelta el código morse. Elige otro
   para volver a leer en él el cuadro de código morse; la línea de debajo cita la fuente de la tabla, y al pulsarla se
   abre la página de ese idioma en la guía.
3. Debajo del cuadro de código morse, elige la notación (**Notation**) y la velocidad de reproducción
   (**Playback speed**), y pulsa **Play** para oírlo y **WAV** para guardarlo.
4. Debajo de los cuadros, elige una forma de introducir código morse: **Keys**, **Telegraph key**, **Audio file** o
   **Microphone**. Cada una pone lo que lee al final del cuadro de código morse. Las opciones de cada una están encima
   de ella: **What the keys hold**, **Telegraph key speed** y la **Listening speed** del micrófono.
5. **Layout**, arriba del todo, pone los cuadros uno al lado del otro o uno encima del otro.
6. **Guide**, la segunda pestaña, enumera los idiomas y muestra la página del elegido, que es el idioma con el que se
   está leyendo cuando se abre la pestaña. Al salir de la pestaña Translate se detienen el sonido y el micrófono.

## Uso en una página

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

El elemento no tiene atributos propios.

- El idioma es el `lang` del elemento o el del ancestro más cercano —normalmente `<html lang>`— y cambia con él. Solo
  cuando ningún elemento declara un idioma se usa el del navegador. Los idiomas son `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (España) `es-419` (Latinoamérica) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru` `th` `ar`
  `nl` `sv` `tr` `hi`; las etiquetas como `zh-TW` o `pt-BR` se asignan al que corresponde. La interfaz y la guía están
  en cada uno de ellos, y el idioma de la página también elige el idioma del código morse inicial. En árabe, la
  herramienta se dispone de derecha a izquierda, y el código morse se mantiene de izquierda a derecha.
- El modo claro u oscuro viene del `color-scheme` de CSS, que por defecto es el ajuste del dispositivo. Para que siga el
  modo oscuro de la página, asígnale uno al elemento: `morse-code-translator { color-scheme: inherit; }` toma el de la
  página, o bien `morse-code-translator { color-scheme: dark; }` mientras la página esté en modo oscuro.
- El elemento ocupa la anchura que le da su contenedor y se reorganiza cuando esta es estrecha.
- No se guarda nada: ni `localStorage`, ni cookies, ni nada en la dirección de la página. Lo que se escribe, los
  archivos de audio elegidos y lo que oye el micrófono se quedan en la página hasta que se cierra, y las opciones
  vuelven a sus valores iniciales.
- Lo que hace el visitante sale como un evento `morse-code-translator` que se propaga hacia arriba (bubbling) y es
  composed. Su `detail` lleva tipos, idiomas, velocidades y resultados, nunca el texto ni el código morse escritos, un
  sonido, el nombre o el contenido de un archivo, ni lo que oye el micrófono. Lo que se escribe, lo que se introduce con
  las teclas o el manipulador y los controles deslizantes de velocidad se envían cuando llevan 1,5 segundos quietos:

  | `detail.type` | Se envía cuando                                                                                                                                | Otros campos                                                                                                                                                                                             |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | Se escribió a mano en el cuadro de texto o en el de código morse. No se envían un cuadro vacío ni lo mismo escrito otra vez en el mismo idioma | `direction` (`encode`, `decode`), `language`, `result` (`ok`, o `unknown` cuando algo no tenía equivalente)                                                                                              |
  | `language`    | Cambió el idioma del código morse                                                                                                              | `language`, `how` (`manual`, o `automatic` cuando siguió al texto)                                                                                                                                       |
  | `play`        | Se pulsó Play con algo que reproducir                                                                                                          | `wpm`, `result` (`playing`, o `silent` cuando el navegador no tiene sonido)                                                                                                                              |
  | `download`    | Se descargó el archivo WAV                                                                                                                     | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                    |
  | `input`       | Se introdujo código morse con las teclas o el manipulador telegráfico                                                                          | `way` (`keys`, `telegraph_key`), `language` y, para el manipulador, `wpm` tal como se leyó                                                                                                               |
  | `recording`   | Se leyó un archivo de audio                                                                                                                    | `result` (`read`, `no_tone`, `unreadable`), `wpm` si se leyó, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                             |
  | `microphone`  | El micrófono se inició o se detuvo                                                                                                             | `action` (`start`, `stop`); al iniciarse, `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`); al detenerse, `wpm` (`null` cuando no se oyó nada)                                        |
  | `setting`     | Se eligió una opción o se ajustó una velocidad                                                                                                 | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) con `value`, el id de la opción en snake case, como `text_over_morse`; o `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) con `wpm` |
  | `tab`         | Se eligió una pestaña                                                                                                                          | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                       |
  | `explain`     | Se eligió la página de un idioma en la guía                                                                                                    | `language`, `from` (`list`, o `basis` para la línea de debajo del idioma del código morse)                                                                                                               |

  `language` es `international` o el código del idioma: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de`
  `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` y los tipos `Locale`, `LanguageTag` y `TranslatorEvent` se exportan.

Una compilación propia puede añadir dos partes a la herramienta. `buttonRowItem()` devuelve un componente de Svelte que
se dibuja al final de la fila de formas de introducir código morse, y `footer()`, uno que se dibuja en la parte
inferior; cada uno recibe el idioma que se está mostrando (`{ language }`, el tipo `PartProps`) y queda dentro del
shadow root de la herramienta, con sus colores (las propiedades personalizadas `--mct-*`):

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

`src/app/index.ts` no registra nada, así que la subclase puede quedarse con el nombre `morse-code-translator`. El código
fuente está escrito con los alias de ruta definidos en `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) y
carga sus fragmentos con `import()` junto al módulo; para compilarlo se necesitan los mismos alias.

## Estructura

```
src/
├── domain/         las tablas y reglas de cada idioma, convertir texto en código morse y de vuelta, los tiempos, encontrar tonos y velocidad en el sonido, generar el archivo WAV (sin entrada ni salida)
├── data/           el sonido, el micrófono, los archivos de audio y las descargas, los temporizadores, el idioma de la página, los libros de códigos
├── presentation/   lo que dibuja la interfaz: los cuadros, las opciones, las teclas, el manipulador telegráfico, el archivo de audio, el micrófono, la reproducción, la guía
├── ui/             la interfaz (Svelte), sus textos (words/) y las páginas de la guía (explain/)
└── app/            el elemento <morse-code-translator>: index.ts es la API pública y no registra nada, main.ts es el punto de entrada del bundle
tests/              Vitest: las tablas y reglas de cada idioma, los tiempos, los tonos y la velocidad leídos del sonido (los archivos que guarda la herramienta se leen de vuelta), el archivo WAV, los cuadros, las teclas y las entradas, la guía
scripts/            make-codebooks.mjs, que genera los libros de códigos, y la comprobación de que todos los import apuntan hacia dentro: ui → presentation → domain ← data
licenses/           los avisos de los datos de los libros de códigos (Unicode, CNS 11643) y CC BY-SA 4.0
docs/               estos README
index.html          la página de demostración
```

Solo `ui` y `app` importan Svelte; `npm run check` se asegura de ello. Los textos de cada idioma tienen las mismas
claves que los del inglés; el comprobador de tipos se asegura de ello.

## Limitaciones

- Algunos mensajes suenan exactamente igual a velocidades distintas, así que ninguna lectura del sonido puede
  distinguirlos: TTT a 40 palabras por minuto es S a 13⅓, y TTTTT a 15 es la cifra 5 a 5. Un archivo de señales que
  tienen todas la misma duración se lee a la velocidad más cercana a 20 palabras por minuto; corrige el cuadro si se ha
  equivocado.
- El micrófono oye un tono a la vez, y el ruido, otros tonos y una mano poco firme le hacen leer mal. Se ha probado con
  un micrófono real, y en Chrome y Safari con grabaciones introducidas como micrófono; todavía no con una radio.
- Al leerse de vuelta, el código morse sale en mayúsculas y en un solo idioma. Dos escrituras sin señal de cambio entre
  ellas (por ejemplo, el hangul y los kana) se leen de vuelta en una sola, y la herramienta lo indica.
- El vietnamita se lee de vuelta con su ortografía telegráfica (VIEETJ), no con sus signos. Una casilla de letras se lee
  de vuelta como su primera letra (la ไ tailandesa como ใ, la È francesa como É).
- Los caracteres que no tiene ninguna tabla se convierten en `#`, entre ellos los signos de puntuación fuera de la norma
  que envían algunos operadores (`!`, `&`).
- La altura y el volumen del tono son fijos (600 Hz).

## Licencia

MIT (véase [LICENSE](../LICENSE)). Los números de los dos libros de códigos chinos de `src/data/codebook-tables.ts`: la
Unicode License v3 y la Open Government Data License, versión 1.0 — consulta [licenses/data.txt](../licenses/data.txt).
Las licencias de Svelte y de los datos de los libros de códigos están en `THIRD_PARTY_LICENSES.txt`, que genera la
compilación. El icono de arriba: CC BY-SA 4.0 — consulta [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
