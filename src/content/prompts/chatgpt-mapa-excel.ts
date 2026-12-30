import type { Prompt } from "@/types/content";

const slug = "chatgpt-mapa-excel";

export const chatgptMapaExcel: Prompt = {
  id: slug,
  slug,
  toolSlug: "chatgpt",
  use: "research",
  publishedAt: "2026-12-30",
  lastUpdated: "2026-12-30",
  relatedTutorials: ["chatgpt-analizar-excel"],
  relatedComparisons: [],
  copy: {
    es: {
      title: "Mapa de un Excel con ChatGPT antes de calcular",
      metaTitle: "Prompt para mapear un Excel con ChatGPT",
      metaDescription:
        "Prompt listo para copiar en ChatGPT: mapa de columnas, tipos, huecos, duplicados y relaciones de un Excel o CSV, antes de cualquier cálculo. Incluye una tabla de ejemplo.",
      excerpt:
        "Columnas, tipos, huecos, duplicados y relaciones. Sin totales y sin conclusiones.",
      purpose:
        "Sirve cuando subes un Excel o un CSV y todavía no sabes si la hoja se ha leído. Pides el mapa de columnas antes de cualquier suma. La respuesta describe la hoja. No calcula.",
      bestWith:
        "ChatGPT en https://chatgpt.com, en un chat nuevo, con el .xlsx, .xls o .csv adjunto, o con la tabla pegada. Acepta esas hojas; qué ves depende del modelo, del plan y de la cuenta (guía: https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt). La subida tiene límites de plan y de tamaño: https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt. El flujo completo, contrastar el mapa y luego una sola pregunta con método, está en chatgpt-analizar-excel. Este prompt es solo el mapa.",
      prompt: `Antes de calcular nada, dame un mapa de esta hoja. No sumes, no agrupes y no saques conclusiones.

Archivo o tabla:
[adjunta el .xlsx, .xls o .csv, o pega aquí la tabla]

Hoja que importa:
[nombre de la hoja, o «la única hoja»]

Qué voy a decidir después (no lo calcules ahora):
[una frase]

Devuelve solo esto:
1. Hojas: el nombre de cada una. Si una no se puede leer, dilo.
2. Cabecera: si la primera fila nombra las columnas. Filas de datos, sin contar esa cabecera.
3. Mapa de columnas, una fila por columna:
   - nombre
   - qué contiene, con valores copiados tal cual de la hoja
   - tipo: texto, fecha, número o mixto
   - huecos: celdas vacías, con la fila si se ve
   - duplicados: valores o filas que se repiten
4. Relaciones: columnas que parecen ir juntas (un código y un nombre, un código y un estado). Si no ves ninguna, escribe «ninguna clara».
5. Qué impide calcular todavía: huecos, duplicados, tipos mixtos o una hoja que no ha entrado.

Reglas:
- No des totales, sumas, medias, porcentajes ni gráficos.
- No completes un hueco.
- No inventes columnas que no estén en la hoja.
- Copia nombres y valores tal cual. Si dudas del tipo, márcalo.
- Si el mapa no cuadra con la hoja, dilo y para.`,
      example: {
        input: `Ejemplo de entrada. La tabla es de muestra, no un archivo subido a ChatGPT.

Hoja que importa: Pedidos
Qué voy a decidir después: si el listado está listo para revisar envíos. No calcular ahora.

Hoja Pedidos
Pedido | Cliente | Canal | Fecha | Importe | Estado
P-104 | Norte Editorial | Web | 03/11/2026 | 120 | Enviado
P-105 | Estudio Lumen | Tienda | 04/11/2026 |  | Pendiente
P-106 | Norte Editorial | Web | 05/11/2026 | 80 | Enviado
P-104 | Norte Editorial | Web | 03/11/2026 | 120 | Enviado
P-107 | Taller Sur |  | 06/11/2026 | 45 | Pendiente`,
        output: `Ejemplo de la forma de la respuesta. No es una salida obtenida en ChatGPT.

1. Hojas
- Pedidos. Es la única hoja de esta tabla.

2. Cabecera y filas
- La primera fila nombra las columnas: Pedido, Cliente, Canal, Fecha, Importe, Estado.
- Filas de datos, sin la cabecera: P-104, P-105, P-106, P-104, P-107.

3. Mapa de columnas
- Pedido. Contiene P-104, P-105, P-106, P-107. Tipo: texto. Huecos: ninguno. Duplicados: P-104 aparece en la primera fila de datos y otra vez en la cuarta.
- Cliente. Contiene Norte Editorial, Estudio Lumen, Taller Sur. Tipo: texto. Huecos: ninguno. Duplicados: Norte Editorial se repite en las filas de P-104 y P-106.
- Canal. Contiene Web y Tienda. Tipo: texto. Huecos: la fila de P-107 tiene Canal vacío. Duplicados: Web se repite.
- Fecha. Contiene 03/11/2026, 04/11/2026, 05/11/2026, 06/11/2026. Tipo: fecha, si el formato es día/mes/año; si no, márcalo. Huecos: ninguno. Duplicados: 03/11/2026 se repite en las dos filas de P-104.
- Importe. Contiene 120, 80, 45. Tipo: número. Huecos: la fila de P-105 tiene Importe vacío. Duplicados: 120 se repite en las dos filas de P-104.
- Estado. Contiene Enviado y Pendiente. Tipo: texto. Huecos: ninguno. Duplicados: Enviado y Pendiente se repiten.

4. Relaciones
- Pedido P-104 va con Cliente Norte Editorial, Canal Web, Fecha 03/11/2026, Importe 120 y Estado Enviado, en las dos filas iguales.
- Pedido P-106 va con el mismo Cliente Norte Editorial y el mismo Canal Web, con otra Fecha y otro Importe.
- Pedido P-105 va con Estudio Lumen, Canal Tienda y Estado Pendiente; Importe está vacío.
- Pedido P-107 va con Taller Sur y Estado Pendiente; Canal está vacío.

5. Qué impide calcular todavía
- Importe vacío en P-105.
- Canal vacío en P-107.
- La fila de P-104 está duplicada: mismos Pedido, Cliente, Canal, Fecha, Importe y Estado.
- No hay totales, sumas ni porcentajes en este mapa.`,
      },
      tweaks: [
        {
          title: "El CSV trae título y un bloque de cierre",
          body: "Si las primeras filas son un título o un preámbulo, dilo en el hueco de la hoja: «La cabecera no está en la fila 1.» Pide que marque esas filas y que no las trate como datos. El tutorial chatgpt-analizar-excel pide borrar ese preámbulo antes de subir el archivo.",
        },
        {
          title: "Varias hojas",
          body: "Nombra la hoja en el hueco. Añade: «Lista las demás hojas y no las uses.» Si el mapa mezcla columnas de dos hojas, pide que lo rehaga y que no calcule.",
        },
        {
          title: "Cuando el mapa ya cuadra",
          body: "Contrasta en el archivo las columnas, los huecos y la fila duplicada. Si algo no coincide, pide rehacer el mapa. La pregunta de cálculo, el método y el contraste de cifras van después, en chatgpt-analizar-excel.",
        },
      ],
    },
    en: {
      title: "Map an Excel sheet with ChatGPT before calculating",
      metaTitle: "Prompt to map an Excel sheet with ChatGPT",
      metaDescription:
        "A ready-to-copy ChatGPT prompt: column map, types, gaps, duplicates, and relationships in an Excel file or CSV, before any calculation. Includes a sample table.",
      excerpt:
        "Columns, types, gaps, duplicates, and relationships. No totals, and no conclusions.",
      purpose:
        "Use it when you upload an Excel file or a CSV and you do not yet know whether the sheet was read. Ask for the column map before any sum. The reply describes the sheet. It does not calculate.",
      bestWith:
        "ChatGPT at https://chatgpt.com, in a new chat, with the .xlsx, .xls, or .csv attached, or with the table pasted. It accepts those sheets; what you see depends on the model, the plan, and the account (guide: https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt). Upload limits depend on the plan and the file size: https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt. The full flow, checking the map and then one question with a method, is in chatgpt-analizar-excel. This prompt is the map only.",
      prompt: `Before calculating anything, give me a map of this sheet. Do not sum, do not group, and do not draw conclusions.

File or table:
[attach the .xlsx, .xls, or .csv, or paste the table here]

Sheet that matters:
[sheet name, or "the only sheet"]

What I will decide later (do not calculate it now):
[one sentence]

Return only this:
1. Sheets: the name of each one. If a sheet cannot be read, say so.
2. Header: whether the first row names the columns. Data rows, not counting that header.
3. Column map, one row per column:
   - name
   - what it contains, with values copied as written from the sheet
   - type: text, date, number, or mixed
   - gaps: empty cells, with the row if it is visible
   - duplicates: values or rows that repeat
4. Relationships: columns that seem to belong together (a code and a name, a code and a status). If you see none, write "none clear".
5. What still blocks a calculation: gaps, duplicates, mixed types, or a sheet that was not read.

Rules:
- Do not give totals, sums, averages, percentages, or charts.
- Do not fill a gap.
- Do not invent columns that are not on the sheet.
- Copy names and values as written. If you are unsure of the type, mark it.
- If the map does not match the sheet, say so and stop.`,
      example: {
        input: `Example input. The table is sample data, not a file uploaded to ChatGPT.

Sheet that matters: Orders
What I will decide later: whether the list is ready to review shipments. Do not calculate now.

Sheet Orders
Order | Customer | Channel | Date | Amount | Status
P-104 | Norte Editorial | Web | 03/11/2026 | 120 | Shipped
P-105 | Estudio Lumen | Store | 04/11/2026 |  | Pending
P-106 | Norte Editorial | Web | 05/11/2026 | 80 | Shipped
P-104 | Norte Editorial | Web | 03/11/2026 | 120 | Shipped
P-107 | Taller Sur |  | 06/11/2026 | 45 | Pending`,
        output: `Example of the shape of the reply. This is not an output obtained in ChatGPT.

1. Sheets
- Orders. It is the only sheet in this table.

2. Header and rows
- The first row names the columns: Order, Customer, Channel, Date, Amount, Status.
- Data rows, without the header: P-104, P-105, P-106, P-104, P-107.

3. Column map
- Order. Contains P-104, P-105, P-106, P-107. Type: text. Gaps: none. Duplicates: P-104 appears on the first data row and again on the fourth.
- Customer. Contains Norte Editorial, Estudio Lumen, Taller Sur. Type: text. Gaps: none. Duplicates: Norte Editorial repeats on the P-104 and P-106 rows.
- Channel. Contains Web and Store. Type: text. Gaps: the P-107 row has an empty Channel. Duplicates: Web repeats.
- Date. Contains 03/11/2026, 04/11/2026, 05/11/2026, 06/11/2026. Type: date, if the format is day/month/year; if not, mark it. Gaps: none. Duplicates: 03/11/2026 repeats on the two P-104 rows.
- Amount. Contains 120, 80, 45. Type: number. Gaps: the P-105 row has an empty Amount. Duplicates: 120 repeats on the two P-104 rows.
- Status. Contains Shipped and Pending. Type: text. Gaps: none. Duplicates: Shipped and Pending repeat.

4. Relationships
- Order P-104 goes with Customer Norte Editorial, Channel Web, Date 03/11/2026, Amount 120, and Status Shipped, on the two identical rows.
- Order P-106 goes with the same Customer Norte Editorial and the same Channel Web, with a different Date and a different Amount.
- Order P-105 goes with Estudio Lumen, Channel Store, and Status Pending; Amount is empty.
- Order P-107 goes with Taller Sur and Status Pending; Channel is empty.

5. What still blocks a calculation
- Amount empty on P-105.
- Channel empty on P-107.
- The P-104 row is duplicated: same Order, Customer, Channel, Date, Amount, and Status.
- This map has no totals, sums, or percentages.`,
      },
      tweaks: [
        {
          title: "The CSV starts with a title and a closing block",
          body: "If the first rows are a title or a preamble, say so in the sheet blank: \"The header is not on row 1.\" Ask it to mark those rows and not treat them as data. The tutorial chatgpt-analizar-excel asks you to delete that preamble before uploading the file.",
        },
        {
          title: "Several sheets",
          body: "Name the sheet in the blank. Add: \"List the other sheets and do not use them.\" If the map mixes columns from two sheets, ask it to redo the map and not to calculate.",
        },
        {
          title: "When the map already matches",
          body: "Check the columns, the gaps, and the duplicate row in the file. If something does not match, ask for the map again. The calculation question, the method, and checking figures come later, in chatgpt-analizar-excel.",
        },
      ],
    },
  },
};
