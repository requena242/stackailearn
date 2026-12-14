import { tutorialHero } from "@/content/media";
import type { Tutorial } from "@/types/content";

const slug = "notion-ai-notas-reunion";

export const notionAiNotasReunion: Tutorial = {
  id: slug,
  slug,
  category: "productivity",
  level: "beginner",
  estimatedTime: 15,
  publishedAt: "2026-12-14",
  lastUpdated: "2026-12-14",
  toolsUsed: ["notion-ai"],
  relatedTutorials: [
    "notion-ai-primer-flujo",
    "notion-ai-bases-datos",
    "perplexity-preparar-reunion",
  ],
  tags: ["notion", "notion-ai", "notetaker", "reunion", "transcripcion", "acta"],
  hero: tutorialHero(slug, {
    es: {
      alt: "Bloque de notas de reunión en Notion con el resumen y una cita del transcript",
      caption: "El resumen se lee contra la cita del transcript.",
      hint: "Hero 1600×900: bloque Meeting Notes de Notion con Notes, el transcript y un resumen cuya cita muestra el fragmento al pasar el cursor.",
    },
    en: {
      alt: "Notion meeting-notes block with the summary and a transcript citation",
      caption: "Read the summary against the transcript citation.",
      hint: "Hero 1600×900: Notion Meeting Notes block with Notes, the transcript and a summary citation showing the snippet on hover.",
    },
  }),
  copy: {
    es: {
      title: "Notion AI: notas de una reunión contrastadas con la transcripción (2026)",
      metaTitle: "Notion AI: notas de una reunión con Notetaker (2026)",
      metaDescription:
        "Crea la nota con /meet, deja la agenda en Notes, transcribe con consentimiento y contrasta el resumen con las citas. El acta con dueños va en el flujo siguiente.",
      excerpt:
        "Notion Notetaker transcribe la reunión y Notion AI redacta el resumen. Comprueba cada cita antes de convertir esa página en un acta.",
      intro:
        "Este flujo usa Notion Notetaker: graba y transcribe la reunión, y Notion AI genera el resumen a partir del transcript y de lo que escribiste en Notes. El acta con decisiones, dueños y fechas es el paso siguiente, sobre esa misma página. Crear la nota, pedir consentimiento, parar y contrastar las citas cabe en unos 15 minutos. La reunión dura lo que dura.",
      problem:
        "Un chat vacío no estuvo en la reunión. Pegar el audio en otro sitio deja la nota fuera de la página donde trabaja el equipo. Publicar el resumen de Notetaker sin abrir las citas guarda dueños, fechas y frases que el audio no sostiene.",
      whatYouWillLearn: [
        "Crear la nota en la página o en Meetings",
        "Dejar la agenda y el contexto en Notes antes de transcribir",
        "Empezar la transcripción con consentimiento, en la app que oye la llamada",
        "Parar y leer el resumen contra las citas del transcript",
        "Corregir lo que no se dijo y compartir la nota antes del acta",
      ],
      prerequisites: [
        "Un workspace donde Notion documenta Notion Notetaker: plan Business o Enterprise, o una suscripción móvil elegible en la que Notion AI va incluida. El precio vigente está en notion.so/pricing",
        "La app de escritorio para una videollamada. Notion documenta la versión 4.7.0 o superior, macOS 13 o posterior y la última versión de Windows. El navegador solo usa el micrófono",
        "Consentimiento de todas las personas de la reunión para grabar y transcribir",
        "Unos 15 minutos alrededor de una reunión que ya tienes. Notion documenta un límite diario de 10 horas por usuario y que Notetaker no funciona sin conexión",
      ],
      steps: [
        {
          title: "Crea la nota en la página, no en un chat vacío",
          content:
            "En la app de escritorio, escribe `/meet` en la página donde debe vivir la reunión. Si la nota va a ser su propia página, ábrela desde la pestaña `Meetings` de la barra lateral o desde el botón de componer. Si aún no tienes una base de reuniones, Notion crea una privada llamada `My meetings`. El chat de IA suelto no deja transcript que contrastar.",
          whatYouShouldSee:
            "Un bloque de notas de reunión en la página, o una página nueva de reunión, con la sección `Notes` y el control para transcribir.",
          warning:
            "Si `/meet` no aparece en el menú, Notion documenta que el propietario puede tener Meeting notes apagado: `Settings` → `Meeting notes` → `Enable Meeting notes for workspace`.",
          imageDescription:
            "Página de Notion con el bloque de Meeting Notes recién insertado con /meet, todavía sin transcripción.",
        },
        {
          title: "Escribe la agenda en Notes antes de transcribir",
          content:
            "Antes de empezar, rellena `Notes` con la fecha, quién está convocado, qué hay que decidir y los enlaces a los docs que vais a mirar. Notion documenta que el resumen tiene en cuenta esas notas además de la transcripción. Las decisiones con dueño y fecha van en el flujo del acta, cuando ya exista transcript.",
          whatYouShouldSee:
            "La sección `Notes` con agenda, nombres y enlaces, y la transcripción todavía sin empezar.",
          tip: "Si la nota está ligada a un evento del calendario, Notion rellena `Title`, `Date` y `Attendees` con los datos del evento. Sin calendario conectado, escríbelos tú en `Notes`.",
          imageDescription:
            "Bloque de Meeting Notes con Notes relleno: fecha, asistentes, la decisión a cerrar y un enlace a un doc.",
        },
        {
          title: "Pide consentimiento y pulsa Start transcribing",
          content:
            "Cuando la reunión ha empezado, pulsa `Start transcribing`. Notion trata ese clic como confirmación de que todas las personas han consentido la grabación y la transcripción. Dilo en voz alta, pega el texto en el chat de la llamada (icono de ajustes del bloque → `Consent`) o reproduce el mensaje con el icono de altavoz. Ese audio sale por los altavoces del ordenador, no por el micrófono de la videollamada. Con auriculares en el ordenador, la sala no lo oye.",
          whatYouShouldSee:
            "La transcripción en marcha en el bloque, con una línea nueva cuando cambia quien habla.",
          warning:
            "En una videollamada usa la app de escritorio: captura el micrófono y el audio del sistema. En el navegador solo entra el micrófono; con auriculares, Notion documenta que no transcribe a las demás personas. En el móvil, Notion solo transcribe lo que oye el micrófono del teléfono: no captura el audio de la llamada que suena en ese mismo teléfono.",
          imageDescription:
            "Bloque de Meeting Notes con la transcripción ya empezada y las primeras líneas del transcript.",
        },
        {
          title: "Durante la reunión, anota solo lo que el audio no trae",
          content:
            "Deja la conversación en el transcript. En `Notes` añade lo que el micrófono no puede saber: el enlace que alguien pegó en el chat, una cifra que está en un doc y no se leyó en voz alta, o una marca tuya del tipo «esto no se cerró». Notion documenta que el resumen usa el transcript y las notas. Un dueño escrito en `Notes` que nadie dijo puede reaparecer en el resumen.",
          whatYouShouldSee:
            "`Notes` sigue corto. El transcript crece. Tus añadidos son enlaces o marcas, no un segundo acta.",
          tip: "Notion documenta las etiquetas de hablante para un conjunto de idiomas que incluye español e inglés, y salen mejor en un uno a uno virtual con la app de escritorio. En un grupo, en presencial, en el navegador o en el móvil pueden no aparecer. Si no hay nombres, no los inventes al leer el resumen.",
          imageDescription:
            "La misma nota a mitad de reunión: transcript largo y Notes con un enlace y la marca «esto no se cerró».",
        },
        {
          title: "Pulsa Stop y contrasta el resumen con las citas",
          content:
            "Al terminar, pulsa `Stop`. El resumen empieza a generarse. Notion documenta que hace falta al menos un minuto de audio grabado y, como mínimo, unos 300 caracteres transcritos; por debajo de eso no hay resumen. Cuando aparezca, pasa el cursor por cada cita: muestra el fragmento del transcript. Ábrela si la afirmación importa. Dueño, fecha o decisión que el fragmento no sostiene se queda fuera de la nota.",
          whatYouShouldSee:
            "Un resumen con citas. Al pasar el cursor, el fragmento del transcript. La nota sigue en la misma página.",
          warning:
            "Notion documenta que el transcript puede incluir palabras que no se dijeron si hay poco habla o el audio es malo. Ruido o un micrófono lejos empeoran eso. La cita manda sobre la frase fluida del resumen.",
          imageDescription:
            "Resumen de la reunión con una cita bajo el cursor y el fragmento del transcript visible.",
        },
        {
          title: "Quita lo que no se dijo",
          content:
            "Recorre el resumen y borra o marca `[NO SE DIJO]` lo que no está en el transcript ni en `Notes`. Si la forma no sirve — querías decisiones y llegó un párrafo —, cambia `Instructions` al pie del bloque y pulsa `Retry summary` sobre este resumen. Notion documenta que un cambio de instrucciones afecta a grabaciones nuevas o al reanudar la transcripción; el resumen que ya existe se actualiza con `Retry summary`. Pedir una redacción más bonita añade frases que no se dijeron.",
          whatYouShouldSee:
            "Un resumen más corto que el primero, con los huecos marcados, o un segundo resumen tras `Retry summary` que sigue citando el transcript.",
          tip: "Si la reunión ya estaba grabada fuera de Notion, en el bloque: icono de ajustes → `Upload audio`. Notion documenta AAC, M4A, MP3 y WAV. El contraste con las citas es el mismo.",
          imageDescription:
            "Resumen con una frase tachada, la marca [NO SE DIJO] e Instructions visible al pie del bloque.",
        },
        {
          title: "Comparte la nota y pasa al acta",
          content:
            "La nota tiene su propio `Share`. Si está embebida en otra página, ábrela con `Open as page` y elige quién puede verla. El auto-share con participantes internos de un evento del calendario es un ajuste en `Settings` → `Meeting notes` (`Auto-share with internal calendar event participants`). Con el ajuste apagado, Notion no concede acceso por el evento; si la nota está en una base compartida, quien ya ve esa base sigue viéndola. Notion puede ofrecer al acabar la skill `Create follow-up tasks`. El acta es el flujo siguiente, sobre esta página: decisiones, dueños y fechas, y otra pasada para quitar lo que no se dijo.",
          whatYouShouldSee:
            "El panel `Share` de la nota con las personas que deben verla, y la página lista para el flujo del acta.",
          warning:
            "Quien tiene permiso de edición puede parar o pausar la transcripción, también si la empezó otra persona. Comparte cuando el resumen ya está contrastado.",
          imageDescription:
            "Nota de reunión abierta como página, con Share visible y el resumen ya recortado.",
        },
      ],
      realUseCases: [
        {
          title: "Videollamada de equipo",
          body: "App de escritorio, agenda en Notes y citas revisadas. La página pasa al flujo del acta con dueños y fechas.",
        },
        {
          title: "Reunión presencial",
          body: "El micrófono de la sala, en el navegador o en el móvil, según documenta Notion. Sin etiquetas de hablante fiables, el contraste es el fragmento, no el nombre.",
        },
        {
          title: "Audio ya grabado",
          body: "Upload audio al bloque Meeting Notes y la misma lectura de citas antes de compartir la nota.",
        },
      ],
      commonMistakes: [
        {
          title: "Videollamada en el navegador con auriculares",
          body: "Notion documenta que así solo entra tu micrófono. La app de escritorio captura también el audio del sistema.",
        },
        {
          title: "Publicar el resumen sin abrir las citas",
          body: "La prosa puede nombrar un dueño que el fragmento del transcript no dice. La cita manda.",
        },
        {
          title: "Escribir en Notes lo que quieres que haya pasado",
          body: "El resumen usa esas notas. Si nadie lo dijo y no está en un doc enlazado, no lo escribas.",
        },
        {
          title: "Usar la skill de tareas como acta",
          body: "Create follow-up tasks no sustituye la pasada de decisiones, dueños y fechas sobre la página.",
        },
      ],
      conclusion:
        "Notion Notetaker deja la reunión en la página: transcript, notas y un resumen con citas. El resumen es el borrador. Con la nota creada, el consentimiento pedido, la transcripción parada y las citas leídas, esa página ya se puede revisar. Decisiones, dueños y fechas van en el flujo de la página de reunión, sobre el mismo doc.",
      nextSteps: [
        "Cuando el resumen ya está contrastado, sigue el flujo de Notion AI sobre la página de la reunión: decisiones, dueños, fechas y quitar lo que no se dijo.",
        "Si esas notas viven en una base y quieres un resumen por fila, usa las columnas de IA con una fila piloto.",
        "Si antes de entrar te faltan hechos de fuera del workspace, prepáralos con Perplexity y fuentes. Notetaker trabaja con el audio y con Notes.",
      ],
      takeaway:
        "Agenda en Notes, consentimiento, transcripción en la app que oye la llamada, y cada afirmación del resumen contra su cita. El acta viene después, en la misma página.",
    },
    en: {
      title: "Notion AI: meeting notes checked against the transcript (2026)",
      metaTitle: "Notion AI meeting notes with Notetaker (2026)",
      metaDescription:
        "Create the note with /meet, put the agenda in Notes, transcribe with consent and check the summary against citations. The notes with owners are the next flow.",
      excerpt:
        "Notion Notetaker transcribes the meeting and Notion AI drafts the summary. Check each citation before you turn that page into notes with owners.",
      intro:
        "This flow uses Notion Notetaker: it records and transcribes the meeting, and Notion AI builds the summary from the transcript and from what you wrote in Notes. Decisions, owners and dates are the next step, on that same page. Creating the note, asking for consent, stopping and checking citations fits in about 15 minutes. The meeting takes as long as it takes.",
      problem:
        "An empty chat was not in the meeting. Pasting the audio somewhere else leaves the note off the page the team works on. Publishing the Notetaker summary without opening the citations keeps owners, dates and lines the audio does not support.",
      whatYouWillLearn: [
        "Create the note on the page or in Meetings",
        "Put the agenda and context in Notes before you transcribe",
        "Start transcription with consent, in the app that can hear the call",
        "Stop and read the summary against the transcript citations",
        "Remove what was not said and share the note before the action notes",
      ],
      prerequisites: [
        "A workspace where Notion documents Notion Notetaker: Business or Enterprise, or an eligible mobile subscription that includes Notion AI. Current price is on notion.so/pricing",
        "The desktop app for a video call. Notion documents desktop version 4.7.0 or higher, macOS 13 or later and the latest Windows. The browser only uses the microphone",
        "Consent from everyone in the meeting to record and transcribe",
        "About 15 minutes around a meeting you already have. Notion documents a daily limit of 10 hours per user, and Notetaker does not run offline",
      ],
      steps: [
        {
          title: "Create the note on the page, not in an empty chat",
          content:
            "In the desktop app, type `/meet` on the page where the meeting should live. If the note should be its own page, open it from the `Meetings` tab in the sidebar or from the compose button. If you do not have a meetings database yet, Notion creates a private one named `My meetings`. A loose AI chat leaves no transcript to check.",
          whatYouShouldSee:
            "A meeting-notes block on the page, or a new meeting page, with a `Notes` section and the control to transcribe.",
          warning:
            "If `/meet` is missing from the menu, Notion documents that the workspace owner may have Meeting notes turned off: `Settings` → `Meeting notes` → `Enable Meeting notes for workspace`.",
          imageDescription:
            "Notion page with a Meeting Notes block just inserted via /meet, transcription not started.",
        },
        {
          title: "Write the agenda in Notes before you transcribe",
          content:
            "Before you start, fill `Notes` with the date, who is invited, what has to be decided and links to the docs you will look at. Notion documents that the summary takes those notes into account along with the transcript. Decisions with an owner and a date belong to the action-notes flow, once a transcript exists.",
          whatYouShouldSee:
            "The `Notes` section with the agenda, names and links, and transcription not started yet.",
          tip: "If the note is linked to a calendar event, Notion fills `Title`, `Date` and `Attendees` from the event. With no calendar connected, write them yourself in `Notes`.",
          imageDescription:
            "Meeting Notes block with Notes filled in: date, attendees, the decision to close and a link to a doc.",
        },
        {
          title: "Ask for consent and press Start transcribing",
          content:
            "Once the meeting has started, press `Start transcribing`. Notion treats that click as confirmation that everyone has consented to recording and transcription. Say it out loud, paste the text into the call chat (the block’s settings icon → `Consent`) or play the message with the speaker icon. That audio comes out of the computer speakers, not the video-call microphone. With headphones on the computer, the room does not hear it.",
          whatYouShouldSee:
            "Transcription running on the block, with a new line when the speaker changes.",
          warning:
            "For a video call, use the desktop app: it captures the microphone and system audio. In the browser only the microphone comes in; with headphones, Notion documents that it does not transcribe the other people. On mobile, Notion only transcribes what the phone microphone hears: it does not capture call audio playing on that same phone.",
          imageDescription:
            "Meeting Notes block with transcription already started and the first transcript lines.",
        },
        {
          title: "During the meeting, note only what the audio cannot carry",
          content:
            "Leave the conversation in the transcript. In `Notes`, add what the microphone cannot know: a link someone pasted in chat, a figure that lives in a doc and was not read aloud, or your own mark such as «this was not closed». Notion documents that the summary uses the transcript and the notes. An owner written in `Notes` that nobody said can show up again in the summary.",
          whatYouShouldSee:
            "`Notes` stays short. The transcript grows. Your additions are links or marks, not a second set of notes.",
          tip: "Notion documents speaker labels for a set of languages that includes English and Spanish, and they work best in a virtual one-to-one on the desktop app. In a group, in person, in the browser or on mobile they may not appear. If there are no names, do not invent them while reading the summary.",
          imageDescription:
            "The same note mid-meeting: a long transcript and Notes with one link and the mark «this was not closed».",
        },
        {
          title: "Press Stop and check the summary against the citations",
          content:
            "When it ends, press `Stop`. The summary starts generating. Notion documents that it needs at least one minute of recorded audio and, at minimum, about 300 transcribed characters; below that there is no summary. When it appears, hover each citation: it shows the transcript snippet. Open it when the claim matters. An owner, date or decision the snippet does not support stays out of the note.",
          whatYouShouldSee:
            "A summary with citations. On hover, the transcript snippet. The note is still on the same page.",
          warning:
            "Notion documents that the transcript can include words that were not said when there is very little speech or the audio is poor. Noise or a far microphone makes that worse. The citation wins over the smooth sentence in the summary.",
          imageDescription:
            "Meeting summary with one citation under the cursor and the transcript snippet visible.",
        },
        {
          title: "Remove what was not said",
          content:
            "Walk the summary and delete or mark `[NOT SAID]` anything that is not in the transcript or in `Notes`. If the shape is wrong — you wanted decisions and got a paragraph — change `Instructions` at the bottom of the block and press `Retry summary` on this summary. Notion documents that an instruction change applies to new recordings or when you resume transcription; an existing summary updates with `Retry summary`. Asking for prettier wording adds lines that were not said.",
          whatYouShouldSee:
            "A summary shorter than the first, with gaps marked, or a second summary after `Retry summary` that still cites the transcript.",
          tip: "If the meeting was already recorded outside Notion, on the block: settings icon → `Upload audio`. Notion documents AAC, M4A, MP3 and WAV. Checking citations is the same.",
          imageDescription:
            "Summary with one line struck through, the mark [NOT SAID] and Instructions visible at the bottom of the block.",
        },
        {
          title: "Share the note and move on to the action notes",
          content:
            "The note has its own `Share`. If it is embedded in another page, open it with `Open as page` and choose who can see it. Auto-share with internal participants on a calendar event is a setting under `Settings` → `Meeting notes` (`Auto-share with internal calendar event participants`). With that setting off, Notion does not grant access from the event; if the note sits in a shared database, anyone who can already open that database can still open it. Notion may offer the `Create follow-up tasks` skill when you finish. The action notes are the next flow, on this page: decisions, owners and dates, and another pass to remove what was not said.",
          whatYouShouldSee:
            "The note’s `Share` panel with the people who should see it, and the page ready for the action-notes flow.",
          warning:
            "Anyone with edit access can stop or pause transcription, including when someone else started it. Share once the summary has been checked.",
          imageDescription:
            "Meeting note opened as a page, with Share visible and the summary already trimmed.",
        },
      ],
      realUseCases: [
        {
          title: "Team video call",
          body: "Desktop app, agenda in Notes and citations checked. The page moves on to the action-notes flow with owners and dates.",
        },
        {
          title: "In-person meeting",
          body: "The room microphone, in the browser or on mobile, as Notion documents. Without reliable speaker labels, you check the snippet, not the name.",
        },
        {
          title: "Audio you already recorded",
          body: "Upload audio on the Meeting Notes block and read the citations the same way before you share the note.",
        },
      ],
      commonMistakes: [
        {
          title: "A video call in the browser with headphones",
          body: "Notion documents that only your microphone comes in. The desktop app also captures system audio.",
        },
        {
          title: "Publishing the summary without opening citations",
          body: "The prose can name an owner the transcript snippet does not mention. The citation wins.",
        },
        {
          title: "Writing in Notes what you wish had happened",
          body: "The summary uses those notes. If nobody said it and it is not in a linked doc, do not write it.",
        },
        {
          title: "Using the tasks skill as the action notes",
          body: "Create follow-up tasks does not replace the pass for decisions, owners and dates on the page.",
        },
      ],
      conclusion:
        "Notion Notetaker leaves the meeting on the page: transcript, notes and a summary with citations. The summary is the draft. With the note created, consent asked, transcription stopped and citations read, that page can be reviewed. Decisions, owners and dates belong to the meeting-page flow, on the same doc.",
      nextSteps: [
        "Once the summary is checked, follow the Notion AI flow on the meeting page: decisions, owners, dates and removing what was not said.",
        "If those notes live in a database and you want a per-row summary, use AI columns with a pilot row.",
        "If you still need facts from outside the workspace before you walk in, prepare them with Perplexity and sources. Notetaker works from the audio and from Notes.",
      ],
      takeaway:
        "Agenda in Notes, consent, transcription in the app that can hear the call, and every summary claim checked against its citation. The action notes come next, on the same page.",
    },
  },
};
