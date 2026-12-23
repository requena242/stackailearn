import type { Prompt } from "@/types/content";

const slug = "gemini-resumir-hilo-gmail";

export const geminiResumirHiloGmail: Prompt = {
  id: slug,
  slug,
  toolSlug: "gemini",
  use: "research",
  publishedAt: "2026-12-23",
  lastUpdated: "2026-12-23",
  relatedTutorials: ["gemini-workspace-primer-flujo"],
  relatedComparisons: ["gemini-vs-chatgpt-diario", "gemini-vs-claude-diario"],
  copy: {
    es: {
      title: "Resumir un hilo de Gmail en decisiones",
      metaTitle: "Prompt para resumir un hilo de Gmail con Gemini",
      metaDescription:
        "Prompt listo para copiar en Gemini: un hilo de Gmail convertido en decisiones, fechas y lo que no consta. Incluye un hilo de ejemplo y la forma del resultado.",
      excerpt:
        "Decisiones, fechas y huecos de un hilo. Sin borrador de respuesta y sin rellenar lo que nadie escribió.",
      purpose:
        "Sirve cuando abres un hilo largo y necesitas saber qué quedó decidido, qué fecha se nombró y qué sigue abierto. La respuesta es esa lista. No es el correo que envías.",
      bestWith:
        "Gmail en el ordenador, con el hilo abierto y Pregunta a Gemini. La ayuda de Workspace pide abrir el correo, pulsar Pregunta a Gemini y, si quieres, «¿De qué trata este correo?» o «Resume este correo». Este prompt pide decisiones, fechas y «no consta». El panel requiere un plan apto de Google Workspace o de IA de Google, o Google Workspace Experiments en cuentas personales. «Resumir este correo», arriba del hilo, es otra tarjeta. Si el panel no está, pega el hilo. En la aplicación Gemini, conecta Google Workspace, nombra Gmail y no pegues la URL del correo: la ayuda avisa de que puede inventar o usar un correo más antiguo. Después de la lista, el flujo para contrastar y responder está en gemini-workspace-primer-flujo. Guías: https://support.google.com/mail/answer/14355636, https://support.google.com/a/users/answer/14506398 y https://support.google.com/gemini/answer/15229592.",
      prompt: `Resume solo este hilo. No redactes una respuesta y no uses la búsqueda web.

Si el hilo está abierto en Gmail, usa ese hilo. Si lo pego debajo, usa solo ese texto.

Hilo:
[pega aquí, o déjalo vacío si el hilo ya está abierto]

Qué necesito decidir: [una frase].

Devuelve solo esto:
1. Decisiones ya tomadas. Cada una nombra quién la escribió y en qué mensaje. Si nadie la cerró, no la pongas aquí.
2. Fechas y horas que aparecen en el hilo, copiadas tal cual, con el mensaje donde salen.
3. Preguntas que siguen abiertas.
4. Qué no consta. Escribe «no consta» y el dato que falta. No lo completes.

Reglas:
- No conviertas una propuesta en una decisión.
- No añadas dueños, cifras ni fechas que no estén en el hilo.
- Nombres, fechas y cifras se copian como están. Si dudas, márcalo.
- Las sugerencias de Gemini pueden ser inexactas. Esta lista no se envía: contrástala con los mensajes.`,
      example: {
        input: `Ejemplo de hilo. No es un correo real ni una captura de Gmail.

Qué necesito decidir: si el taller del 15 de enero sigue en pie y qué falta antes de avisar a los inscritos.

Asunto: Taller del 15 de enero — sala y materiales

Mensaje 1 — Lucía, 8 de diciembre de 2026
«Propongo el taller el viernes 15 de enero, de 10:00 a 13:00, en la sala B. ¿Confirmáis?»

Mensaje 2 — Marcos, 9 de diciembre de 2026
«La sala B está libre ese día. Confirmo el 15 de enero, 10:00 a 13:00. Los materiales los imprime el estudio. El presupuesto de catering no lo tengo.»

Mensaje 3 — Lucía, 10 de diciembre de 2026
«De acuerdo con la sala y la hora. ¿Quién avisa a los 12 inscritos? Yo no puedo el sábado.»

Mensaje 4 — Marcos, 11 de diciembre de 2026
«Yo aviso a los inscritos el lunes 14 de diciembre. El catering queda abierto: no hay cifra ni proveedor.»`,
        output: `Ejemplo de la forma del resultado. No es una respuesta obtenida en Gmail.

1. Decisiones
- Taller el viernes 15 de enero, de 10:00 a 13:00, en la sala B. Lucía lo propone (mensaje 1). Marcos confirma sala y hora (mensaje 2). Lucía acepta sala y hora (mensaje 3).
- Marcos avisa a los inscritos el lunes 14 de diciembre (mensaje 4).
- Los materiales los imprime el estudio: lo escribe Marcos (mensaje 2). Lucía no lo confirma en los mensajes 3 y 4. No lo cuentes como acuerdo de los dos.

2. Fechas
- 8 de diciembre de 2026: mensaje 1, Lucía.
- 9 de diciembre de 2026: mensaje 2, Marcos.
- 10 de diciembre de 2026: mensaje 3, Lucía.
- 11 de diciembre de 2026: mensaje 4, Marcos.
- Viernes 15 de enero, 10:00 a 13:00: mensajes 1, 2 y 3.
- Lunes 14 de diciembre: mensaje 4, aviso a los inscritos.
- Sábado: Lucía dice que no puede (mensaje 3). El hilo no pone la fecha de ese sábado.

3. Abierto
- Catering: Marcos dice que no tiene el presupuesto (mensaje 2) y que no hay cifra ni proveedor (mensaje 4).

4. No consta
- no consta: la cifra del catering.
- no consta: el proveedor del catering.
- no consta: cuántas copias hay que imprimir.
- no consta: el año del 15 de enero. Los mensajes de diciembre de 2026 dicen «15 de enero» y «viernes 15 de enero», sin año.
- no consta: si Lucía acepta que el estudio imprima los materiales.`
      },
      tweaks: [
        {
          title: "Solo lo que te toca a ti",
          body: "Añade: «En las decisiones, marca cuáles me nombran a mí. El resto, déjalo en la lista, sin convertirlo en una tarea mía.»",
        },
        {
          title: "Un archivo de Drive al lado",
          body: "Si el alcance está en un Documento, una Hoja, una Presentación o un PDF ya subido a Drive, añádelo con Añadir fuentes. Pide que, si el archivo y el hilo no coinciden, escriba qué dice cada uno y no elija. Aunque Fuentes liste el archivo, la ayuda avisa de que Gemini puede omitir una fuente, citar un documento que no sostiene la frase o inventarse una fuente.",
        },
        {
          title: "Después, la respuesta",
          body: "Cuando cada línea se pueda señalar en un mensaje, pasa al flujo de gemini-workspace-primer-flujo: contrastar, pegar en Responder y no enviar el primer texto del panel.",
        },
      ],
    },
    en: {
      title: "Summarize a Gmail thread into decisions",
      metaTitle: "Prompt to summarize a Gmail thread with Gemini",
      metaDescription:
        "A ready-to-copy Gemini prompt: a Gmail thread turned into decisions, dates, and what is not stated. Includes an example thread and the shape of the result.",
      excerpt:
        "Decisions, dates, and gaps from a thread. No reply draft, and nothing filled in that nobody wrote.",
      purpose:
        "Use it when you open a long thread and you need what was decided, which date was named, and what is still open. The reply is that list. It is not the email you send.",
      bestWith:
        "Gmail on a computer, with the thread open and Ask Gemini. Workspace help says to open the email, click Ask Gemini, and optionally use “What’s this email about?” or “Summarize this email.” This prompt asks for decisions, dates, and “not stated.” The panel needs an eligible Google Workspace or Google AI plan, or Google Workspace Experiments on personal accounts. “Summarize this email,” at the top of the thread, is a different card. If the panel is missing, paste the thread. In the Gemini app, connect Google Workspace, name Gmail, and do not paste the email URL: help warns that it can invent details or use an older email. After the list, the flow for checking and replying is gemini-workspace-primer-flujo. Guides: https://support.google.com/mail/answer/14355636, https://support.google.com/a/users/answer/14506398, and https://support.google.com/gemini/answer/15229592.",
      prompt: `Summarize only this thread. Do not draft a reply and do not use web search.

If the thread is open in Gmail, use that thread. If I paste it below, use only that text.

Thread:
[paste here, or leave blank if the thread is already open]

Decision I need to make: [one sentence].

Return only this:
1. Decisions already made. Each one names who wrote it and in which message. If nobody closed it, leave it out of this list.
2. Dates and times that appear in the thread, copied as written, with the message where they appear.
3. Questions that are still open.
4. What is not stated. Write "not stated" and the missing fact. Do not fill it in.

Rules:
- Do not turn a proposal into a decision.
- Do not add owners, figures, or dates that are not in the thread.
- Copy names, dates, and figures as written. If you are unsure, mark it.
- Gemini suggestions can be inaccurate. This list is not sent: check it against the messages.`,
      example: {
        input: `Example thread. This is not a real email and not a Gmail screenshot.

Decision I need to make: whether the 15 January workshop still stands, and what is missing before anyone writes to the people who signed up.

Subject: 15 January workshop — room and materials

Message 1 — Lucía, 8 December 2026
"I propose the workshop on Friday 15 January, 10:00 to 13:00, in room B. Can you confirm?"

Message 2 — Marcos, 9 December 2026
"Room B is free that day. I confirm 15 January, 10:00 to 13:00. The studio prints the materials. I do not have the catering budget."

Message 3 — Lucía, 10 December 2026
"Agreed on the room and the time. Who writes to the 12 people who signed up? I cannot do Saturday."

Message 4 — Marcos, 11 December 2026
"I will write to the people who signed up on Monday 14 December. Catering stays open: there is no figure and no vendor."`,
        output: `Example of the shape of the result. This is not a reply obtained in Gmail.

1. Decisions
- Workshop on Friday 15 January, 10:00 to 13:00, in room B. Lucía proposes it (message 1). Marcos confirms room and time (message 2). Lucía agrees on room and time (message 3).
- Marcos writes to the people who signed up on Monday 14 December (message 4).
- The studio prints the materials: Marcos writes that (message 2). Lucía does not confirm it in messages 3 and 4. Do not count it as an agreement between both of them.

2. Dates
- 8 December 2026: message 1, Lucía.
- 9 December 2026: message 2, Marcos.
- 10 December 2026: message 3, Lucía.
- 11 December 2026: message 4, Marcos.
- Friday 15 January, 10:00 to 13:00: messages 1, 2, and 3.
- Monday 14 December: message 4, writing to the people who signed up.
- Saturday: Lucía says she cannot (message 3). The thread does not date that Saturday.

3. Open
- Catering: Marcos says he does not have the budget (message 2) and that there is no figure and no vendor (message 4).

4. Not stated
- not stated: the catering figure.
- not stated: the catering vendor.
- not stated: how many copies to print.
- not stated: the year of 15 January. The December 2026 messages say "15 January" and "Friday 15 January", with no year.
- not stated: whether Lucía agrees that the studio prints the materials.`
      },
      tweaks: [
        {
          title: "Only what is yours",
          body: "Add: \"In the decisions, mark the ones that name me. Leave the rest on the list, and do not turn them into a task of mine.\"",
        },
        {
          title: "A Drive file beside the thread",
          body: "If the scope lives in a Doc, Sheet, Slides deck, or a PDF already uploaded to Drive, add it with Add sources. Ask that, if the file and the thread disagree, it writes what each one says and does not pick a winner. Even when Sources lists the file, help warns that Gemini can miss a source, cite a document that does not support the sentence, or make up a source.",
        },
        {
          title: "Then the reply",
          body: "When every line can be pointed at in a message, continue with gemini-workspace-primer-flujo: check the list, paste into Reply, and do not send the panel's first text.",
        },
      ],
    },
  },
};
