import { tutorialHero } from "@/content/media";
import type { Tutorial } from "@/types/content";

const slug = "notebooklm-estudiar-temario";

export const notebooklmEstudiarTemario: Tutorial = {
  id: slug,
  slug,
  category: "research",
  level: "beginner",
  estimatedTime: 20,
  publishedAt: "2026-12-18",
  lastUpdated: "2026-12-18",
  toolsUsed: ["notebooklm"],
  relatedTutorials: [
    "notebooklm-primer-briefing",
    "notebooklm-audio-overview",
    "perplexity-investigacion-con-fuentes",
    "chatgpt-projects-primer-flujo",
    "claude-analizar-pdf",
  ],
  tags: ["notebooklm", "estudio", "temario", "fuentes", "citas"],
  hero: tutorialHero(slug, {
    es: {
      alt: "Cuaderno de NotebookLM con fuentes del temario marcadas, chat con cita y guía de estudio en Studio",
      caption: "El repaso útil es el pasaje que abriste, no la tarjeta que sonaba bien.",
      hint:
        "Hero 1600×900: panel Fuentes con dos lecturas marcadas y el resto sin marcar, chat en Guía de aprendizaje con una cita, Studio con una guía de estudio.",
    },
    en: {
      alt: "NotebookLM notebook with syllabus sources selected, a cited chat reply and a study guide in Studio",
      caption: "The useful review is the passage you opened, not the card that sounded right.",
      hint:
        "Hero 1600×900: Sources panel with two readings checked and the rest unchecked, Learning Guide chat with a citation, Studio with a study guide.",
    },
  }),
  copy: {
    es: {
      title: "NotebookLM: estudiar un temario con tus fuentes (2026)",
      metaTitle: "Estudiar un temario en NotebookLM con citas al pasaje",
      metaDescription:
        "Flujo para un temario ya cargado en NotebookLM: fuentes de la unidad, Guía de aprendizaje, citas al pasaje, guía de estudio y tarjetas o cuestionario.",
      excerpt:
        "Con el temario ya en el cuaderno: marcas la unidad, preguntas en Guía de aprendizaje, abres cada cita y sacas una guía más un repaso.",
      intro:
        "Este flujo estudia un temario que ya tienes dentro de NotebookLM: PDFs, apuntes, Documentos, diapositivas o vídeos de clase ya cargados. En unos 20 minutos dejas marcada solo la unidad de hoy, pones el chat en Guía de aprendizaje, abres la cita en el pasaje, generas una guía de estudio y haces tarjetas o un cuestionario. La app está en https://notebook.google.com (notebooklm.google.com abre la misma dirección). La ayuda de Google titula el producto Gemini Notebook. Si el cuaderno aún no existe, el paso previo es notebooklm-primer-briefing. El mapa de cuándo usar NotebookLM, ChatGPT, Claude o Perplexity para estudiar está en mejores-herramientas-ia-estudiar (/compare/mejores-herramientas-ia-estudiar).",
      problem:
        "Preguntar al cuaderno entero, o copiar la guía de estudio sin abrir la cita, mezcla unidades y deja afirmaciones que el pasaje no sostiene. El repaso de esta sesión es lo que leíste en la fuente marcada, escrito fuera del cuaderno.",
      whatYouWillLearn: [
        "Dejar marcadas solo las fuentes de la unidad que vas a estudiar",
        "Poner el chat en Guía de aprendizaje y pedir un concepto con citas",
        "Abrir la cita en el pasaje y guardar como nota lo que aguanta",
        "Generar una guía de estudio como informe de documento y revisarla",
        "Generar tarjetas o un cuestionario, y contrastar Explicar con el pasaje",
        "Pasar a un doc lo que puedes defender y anotar qué fuente entró",
      ],
      prerequisites: [
        "Cuenta de Google y el cuaderno abierto en https://notebook.google.com. La ayuda del chat, los informes y la personalización están pensados para la web: https://support.google.com/gemininotebook/answer/16179559",
        "Permiso de editor en ese cuaderno. Hace falta para generar informes, tarjetas y cuestionarios: https://support.google.com/gemininotebook/answer/18323649 y https://support.google.com/gemininotebook/answer/16958963",
        "El temario ya cargado. Tipos, tope de la versión sin coste (hasta 50 fuentes) y tope por fuente (hasta 500.000 palabras o 200 MB en archivos subidos) están en https://support.google.com/gemininotebook/answer/16215270. Si todavía no hay cuaderno, haz antes notebooklm-primer-briefing",
        "Unos 20 minutos y un doc vacío fuera de NotebookLM para la hoja de estudio",
      ],
      steps: [
        {
          title: "Abre el cuaderno y deja marcadas solo las fuentes de esta unidad",
          content:
            "Entra en https://notebook.google.com y abre el cuaderno del curso. En el panel Fuentes, marca solo las lecturas de la unidad de hoy y desmarca el resto. La ayuda de fuentes dice que, para hablar con un conjunto concreto, las seleccionas una a una en el panel Fuente: https://support.google.com/gemininotebook/answer/16215270. La ayuda para crear el cuaderno dice lo mismo: + Añadir, o desmarcar fuentes concretas en el panel Fuentes: https://support.google.com/gemininotebook/answer/16206563.\n\nSi falta una lectura que ya tienes (PDF, Documento, presentación, texto pegado, URL o YouTube público con subtítulos), añádela con Añadir fuentes y espera a que deje de cargar. Este flujo no busca material nuevo en la web: el temario ya está elegido. No subas documentos de los que no tengas los derechos; la misma página de fuentes lo pide así.",
          whatYouShouldSee:
            "Panel Fuentes con las lecturas de la unidad marcadas y el resto del curso sin marcar, sin errores de carga.",
          tip: "Con 5 fuentes o más, la ayuda dice que el cuaderno puede etiquetarlas por tema. Puedes mover la unidad de hoy a una etiqueta o dejar la selección manual.",
          warning:
            "Una fuente de Drive inaccesible cuenta para el límite y el chat no la usa. Si una lectura sale atenuada, pide acceso o quítala de la lista antes de estudiar.",
          imageDescription:
            "Panel Fuentes con dos PDFs y un Documento marcados, y otras lecturas del curso sin marcar.",
        },
        {
          title: "Pon el chat en Guía de aprendizaje y pregunta un concepto",
          content:
            "En el panel de conversación, selecciona Configurar chat. Elige el tono Guía de aprendizaje, una longitud (Más corta, Predeterminada o Más larga) y pulsa Guardar. La ayuda del chat describe Guía de aprendizaje como el tono para contenido educativo: https://support.google.com/gemininotebook/answer/16179559.\n\nEscribe una pregunta de un solo concepto, con las fuentes de la unidad ya marcadas. Ejemplo: «Explica [concepto del temario] solo con las fuentes marcadas. Cita cada afirmación. Si el pasaje no lo dice, escribe [no está en las fuentes]. No añadas ejemplos de fuera del cuaderno.» La ayuda dice que las respuestas del chat solo usan datos de tus fuentes. Si pides una tarea creativa, puede responder que no puede contestar: reformula hacia el material.",
          whatYouShouldSee:
            "Respuesta con citas junto a las afirmaciones, y huecos marcados donde la fuente no llega.",
          tip: "Si la respuesta mezcla otra unidad, vuelve al panel Fuentes y comprueba qué casillas siguen marcadas.",
          imageDescription:
            "Chat con Configurar chat en Guía de aprendizaje y una respuesta citada sobre un concepto del temario.",
        },
        {
          title: "Abre la cita en el pasaje y guarda la nota que aguanta",
          content:
            "Pasa el cursor por una cita para ver el texto citado completo. Selecciónala para ir al pasaje en la fuente. Esos dos gestos están en la ayuda del chat: https://support.google.com/gemininotebook/answer/16179559. Lee el párrafo, la diapositiva o el tramo de la transcripción. Si la frase del chat no está en ese pasaje, no entra en la hoja de estudio.\n\nEn una respuesta que sí aguanta, selecciona Guardar en una nota. La ayuda dice que la nota conserva el formato original, incluidas las citas en las que se puede hacer clic. Si la fuente es muy breve, la misma ayuda de fuentes avisa de que el cuaderno puede referirse al documento entero sin citar un texto concreto: https://support.google.com/gemininotebook/answer/16215270. En ese caso, abre la fuente y lee el documento, no solo el número de cita.",
          whatYouShouldSee:
            "El visor de la fuente en el pasaje citado, y una nota en el cuaderno con las citas todavía clicables.",
          warning:
            "Una cita que solo repite el título no sostiene el dato. Abre el cuerpo del texto.",
          imageDescription:
            "Cita abierta con el pasaje resaltado en el PDF o la transcripción, y la opción Guardar en una nota visible.",
        },
        {
          title: "Genera la guía de estudio como informe de documento",
          content:
            "En Studio, selecciona Informes Documento. Elige la plantilla guía de estudio (la ayuda para crear el cuaderno la lista junto a preguntas frecuentes y resumen: https://support.google.com/gemininotebook/answer/16206563). La guía de universidad de Google describe esa plantilla como conceptos clave y material de prueba: cuestionario de respuesta corta, preguntas de ensayo sugeridas y glosario (https://services.google.com/fh/files/misc/get_started_with_gemini_downloadable_guide_2026.pdf).\n\nJunto al nombre de la plantilla, selecciona Editar. Acota la petición a la unidad y a las fuentes marcadas, por ejemplo: «Guía de estudio de [unidad], solo con las fuentes marcadas. Términos que el texto define, preguntas cortas y huecos. No cubras otras unidades.» Pulsa Generar ahora. Personalizar la generación es solo en la web, y la ayuda de informes dice que el texto puede tener errores: https://support.google.com/gemininotebook/answer/18323649. Cuando aparezca, abre dos líneas que vayas a memorizar y contrástalas con el paso anterior: cita y pasaje.",
          whatYouShouldSee:
            "Un informe de documento en Studio, con la plantilla de guía de estudio, y citas o referencias que puedes abrir.",
          tip: "El menú de tres puntos del informe incluye Exportar a Documentos. Lo que edites en ese Documento no vuelve al cuaderno: la ayuda de creación lo dice así.",
          imageDescription:
            "Studio en Informes Documento, plantilla guía de estudio en Editar, y el informe generado debajo.",
        },
        {
          title: "Genera tarjetas o un cuestionario, uno de los dos",
          content:
            "En Studio, elige Tarjetas didácticas o Cuestionarios. Uno por sesión. Con el icono de lápiz, antes de generar, fija la dificultad (fácil, intermedio o difícil), la cantidad (menos, estándar o más) y una petición de la unidad. Ejemplo: «Tarjetas de [unidad] con definiciones y relaciones que están en las fuentes marcadas.» Hace falta permiso de editor. Se generan en segundo plano. La página de la función es https://support.google.com/gemininotebook/answer/16958963.\n\nDeja el otro formato para otra sesión. Preguntas frecuentes, mapa mental y resumen de audio son otras salidas del mismo cuaderno; el audio tiene su propio flujo en notebooklm-audio-overview.",
          whatYouShouldSee:
            "El visor de tarjetas o de cuestionario, con los controles de cantidad y la petición de la unidad aplicados.",
          warning:
            "Si una fuente es un libro de Play Libros, la ayuda avisa de que la descarga de artefactos puede no estar disponible por restricciones del editor.",
          imageDescription:
            "Panel de personalización de tarjetas con dificultad, cantidad y la petición de la unidad, o el visor del cuestionario.",
        },
        {
          title: "Practica y contrasta Explicar con el pasaje",
          content:
            "En las tarjetas, marca La entiendo o No la entiendo. Al terminar puedes repetir las mismas, todas, o Solo las tarjetas que faltan. En el cuestionario, Pista ayuda a pensar la pregunta; Anterior y Siguiente cambian de ítem. En una tarjeta o una respuesta que no te cuadre, pulsa Explicar.\n\nSi la explicación trae una cita, ábrela y lee el pasaje, igual que en el chat. Si no trae cita, vuelve al chat con las mismas fuentes marcadas y pide el pasaje de esa afirmación. El resultado de la sesión recuerda el progreso para retomarlo; no es una nota del curso. Los controles están en https://support.google.com/gemininotebook/answer/16958963.",
          whatYouShouldSee:
            "Una tarjeta marcada o una pregunta con Explicar abierto, y el pasaje de la fuente a la vista cuando hay cita.",
          proTip:
            "Anota en el doc externo tres ítems de «No la entiendo» con el título de la fuente. Esa lista es el repaso de mañana.",
          imageDescription:
            "Tarjeta con No la entiendo y el botón Explicar, junto al visor de la fuente en el pasaje.",
        },
        {
          title: "Pasa al doc lo que puedes defender y anota las fuentes",
          content:
            "En el doc de fuera, escribe solo lo que abriste en el pasaje: término, frase tuya y fuente. Los huecos quedan como [no está en las fuentes]. Lista qué fuentes estaban marcadas y la fecha. Si más tarde cambias o borras una fuente, la ayuda dice que las salidas de Studio hechas con ella no se actualizan solas: https://support.google.com/gemininotebook/answer/16215270. Para volver a estudiar esa unidad, regenera la guía o las tarjetas con las fuentes ya actualizadas.\n\nExportar a Documentos sirve para llevarte la guía. El texto del examen lo escribes tú, a partir de esa hoja. Si el siguiente paso es explicar con tus palabras en un Project, el flujo es chatgpt-projects-primer-flujo. Si el atasco es un solo PDF largo, el flujo es claude-analizar-pdf.",
          whatYouShouldSee:
            "Un doc con términos que puedes señalar en la fuente, huecos explícitos y la lista de fuentes marcadas con fecha.",
          warning:
            "Compartir el cuaderno da acceso de lector o editor a las fuentes. Revisa Compartir antes de pasar el enlace de la guía.",
          imageDescription:
            "Documento externo con tres términos, la fuente de cada uno y una línea [no está en las fuentes].",
        },
      ],
      realUseCases: [
        {
          title: "La unidad de esta semana",
          body: "Dos PDFs y el Documento de apuntes marcados. Guía de estudio de esa unidad y tarjetas solo de lo que marcaste como No la entiendo.",
        },
        {
          title: "Clase en vídeo más diapositivas",
          body: "La cita del chat abre la transcripción o el texto de la diapositiva. La hoja de estudio se queda con lo que leíste ahí.",
        },
        {
          title: "Cuaderno compartido del curso",
          body: "El cuaderno tiene el temario entero. Antes de preguntar, desmarcas las otras unidades y dejas la lectura de hoy.",
        },
      ],
      commonMistakes: [
        {
          title: "Dejar marcado todo el curso",
          body: "La respuesta mezcla unidades. La casilla del panel Fuentes es el temario de esta sesión.",
        },
        {
          title: "Memorizar la guía sin abrir la cita",
          body: "La ayuda de informes dice que el texto puede tener errores. El pasaje es la comprobación.",
        },
        {
          title: "Tratar el cuestionario como nota del curso",
          body: "El resultado sirve para elegir qué tarjetas repetir. La hoja de estudio es el doc donde escribiste el pasaje.",
        },
      ],
      conclusion:
        "Estudiar un temario en NotebookLM es un ciclo corto: fuentes de la unidad marcadas, Guía de aprendizaje, cita abierta en el pasaje, una guía de estudio revisada y un solo repaso (tarjetas o cuestionario). Lo que puedes defender queda en un doc, con los huecos escritos.",
      nextSteps: [
        "Si el cuaderno todavía no tiene las fuentes, sigue notebooklm-primer-briefing.",
        "Para escuchar la unidad en el trayecto, sigue notebooklm-audio-overview.",
        "Para el resto del curso (práctica en ChatGPT, un capítulo largo en Claude o buscar lo que aún no tienes en Perplexity), abre mejores-herramientas-ia-estudiar (/compare/mejores-herramientas-ia-estudiar).",
      ],
      takeaway:
        "Unidad marcada, cita abierta en el pasaje, guía revisada y un solo repaso — la hoja de estudio vive fuera del cuaderno.",
    },
    en: {
      title: "NotebookLM: study a syllabus from the sources you already have (2026)",
      metaTitle: "Study a syllabus in NotebookLM with passage citations",
      metaDescription:
        "A flow for a syllabus already in NotebookLM: select the unit’s sources, use Learning Guide, open each citation, then a study guide and flashcards or a quiz.",
      excerpt:
        "With the syllabus already in the notebook: select the unit, ask in Learning Guide, open each citation, then make a study guide and one review set.",
      intro:
        "This flow studies a syllabus you already have inside NotebookLM: PDFs, notes, Docs, slides or class videos already loaded. In about 20 minutes you leave only today’s unit selected, set chat to Learning Guide, open the citation in the passage, generate a study guide and run flashcards or a quiz. The app is at https://notebook.google.com (notebooklm.google.com opens the same address). Google’s help center titles the product Gemini Notebook. If the notebook does not exist yet, the previous step is notebooklm-primer-briefing. The map for when to use NotebookLM, ChatGPT, Claude or Perplexity to study is mejores-herramientas-ia-estudiar (/compare/mejores-herramientas-ia-estudiar).",
      problem:
        "Asking the whole notebook, or copying the study guide without opening the citation, mixes units and leaves claims the passage does not support. The review from this session is what you read in the selected source, written outside the notebook.",
      whatYouWillLearn: [
        "Leave only this unit’s sources selected",
        "Set chat to Learning Guide and ask for one concept with citations",
        "Open the citation in the passage and save a note that holds up",
        "Generate a study guide as a document report and check it",
        "Generate flashcards or a quiz, and check Explain against the passage",
        "Move what you can defend into a doc and record which sources were selected",
      ],
      prerequisites: [
        "A Google account and the notebook open at https://notebook.google.com. Chat help, reports and customization are documented for the web: https://support.google.com/gemininotebook/answer/16179559",
        "Edit access on that notebook. You need it to generate reports, flashcards and quizzes: https://support.google.com/gemininotebook/answer/18323649 and https://support.google.com/gemininotebook/answer/16958963",
        "The syllabus already loaded. Types, the no-cost cap (up to 50 sources) and the per-source cap (up to 500,000 words or 200 MB for uploaded files) are at https://support.google.com/gemininotebook/answer/16215270. If there is no notebook yet, do notebooklm-primer-briefing first",
        "About 20 minutes and an empty doc outside NotebookLM for the study sheet",
      ],
      steps: [
        {
          title: "Open the notebook and select only this unit’s sources",
          content:
            "Go to https://notebook.google.com and open the course notebook. In the Sources panel, check only today’s readings and uncheck the rest. The sources help says that to chat with a specific set you select them individually in the Source panel: https://support.google.com/gemininotebook/answer/16215270. The create-notebook help says the same: + Add, or unselect individual sources in the Sources panel: https://support.google.com/gemininotebook/answer/16206563.\n\nIf a reading you already have is missing (PDF, Doc, slides, pasted text, URL or a public YouTube video with captions), add it with Add sources and wait until it finishes loading. This flow does not search the web for new material: the syllabus is already chosen. Do not upload documents you do not have rights to; the sources page says that.",
          whatYouShouldSee:
            "A Sources panel with this unit’s readings checked and the rest of the course unchecked, with no load errors.",
          tip: "With 5 or more sources, the help says the notebook can label them by topic. You can move today’s unit under a label, or keep selecting by hand.",
          warning:
            "An inaccessible Drive source still counts toward the limit, and chat will not use it. If a reading is grayed out, request access or remove it before you study.",
          imageDescription:
            "Sources panel with two PDFs and one Doc checked, and other course readings unchecked.",
        },
        {
          title: "Set chat to Learning Guide and ask about one concept",
          content:
            "In the chat panel, select Configure Chat. Choose the Learning Guide style, a response length (Shorter, Default or Longer) and select Save. The chat help describes Learning Guide as the style for educational content: https://support.google.com/gemininotebook/answer/16179559.\n\nAsk about one concept, with the unit’s sources already selected. Example: «Explain [syllabus concept] using only the selected sources. Cite each claim. If the passage does not say it, write [not in the sources]. Do not add examples from outside the notebook.» The help says chat replies use only data from your sources. If you ask for a creative task, it may say it cannot answer: rephrase toward the material.",
          whatYouShouldSee:
            "A reply with citations next to the claims, and gaps marked where the source does not go.",
          tip: "If the reply mixes another unit, go back to the Sources panel and check which boxes are still selected.",
          imageDescription:
            "Chat with Configure Chat set to Learning Guide and a cited reply about one syllabus concept.",
        },
        {
          title: "Open the citation in the passage and save the note that holds",
          content:
            "Hover a citation to see the full quoted text. Select it to jump to the passage in the source. Those two gestures are in the chat help: https://support.google.com/gemininotebook/answer/16179559. Read the paragraph, the slide or the transcript segment. If the chat sentence is not in that passage, it does not go on the study sheet.\n\nOn a reply that does hold, select Save to note. The help says the note keeps the original format, including clickable inline citations. If the source is very short, the sources help says the notebook may refer to the whole document without citing specific text: https://support.google.com/gemininotebook/answer/16215270. In that case, open the source and read the document, not only the citation number.",
          whatYouShouldSee:
            "The source viewer on the cited passage, and a note in the notebook with citations still clickable.",
          warning:
            "A citation that only repeats the title does not support the claim. Open the body text.",
          imageDescription:
            "An opened citation with the passage highlighted in the PDF or transcript, and Save to note visible.",
        },
        {
          title: "Generate the study guide as a document report",
          content:
            "In Studio, select Reports Document. Choose the study guide template (the create-notebook help lists it next to FAQ and briefing document: https://support.google.com/gemininotebook/answer/16206563). Google’s college guide describes that template as key concepts and test materials: a short-answer quiz, suggested essay questions and a glossary (https://services.google.com/fh/files/misc/get_started_with_gemini_downloadable_guide_2026.pdf).\n\nNext to the template name, select Edit. Narrow the prompt to this unit and the selected sources, for example: «Study guide for [unit], using only the selected sources. Terms the text defines, short questions and gaps. Do not cover other units.» Select Generate now. Customizing generation is web-only, and the reports help says the text may contain mistakes: https://support.google.com/gemininotebook/answer/18323649. When it appears, open two lines you plan to memorize and check them the way you did in the previous step: citation and passage.",
          whatYouShouldSee:
            "A document report in Studio from the study guide template, with citations or references you can open.",
          tip: "The report’s three-dot menu includes Export to Docs. Edits in that Doc do not sync back to the notebook: the create-notebook help says so.",
          imageDescription:
            "Studio on Reports Document, the study guide template open in Edit, and the generated report below.",
        },
        {
          title: "Generate flashcards or a quiz, one of the two",
          content:
            "In Studio, choose Flashcards or Quizzes. One per session. With the pencil icon, before you generate, set difficulty (easy, medium or hard), the number (fewer, standard or more) and a prompt for the unit. Example: «Cards for [unit] with definitions and relationships that are in the selected sources.» You need edit access. They generate in the background. The feature page is https://support.google.com/gemininotebook/answer/16958963.\n\nLeave the other format for another session. FAQ, mind map and Audio Overview are other outputs from the same notebook; the audio has its own flow in notebooklm-audio-overview.",
          whatYouShouldSee:
            "The flashcard or quiz viewer, with the number control and the unit prompt applied.",
          warning:
            "If a source is a Play Books ebook, the help says artifact download may be unavailable because of the publisher’s restrictions.",
          imageDescription:
            "Flashcard customization with difficulty, number and the unit prompt, or the quiz viewer.",
        },
        {
          title: "Practice and check Explain against the passage",
          content:
            "On flashcards, mark Got it! or Missed it!. At the end you can practice again with Same cards, All cards, or Only cards you missed. On a quiz, Hint helps you think about a question; Previous and Next move between items. On a card or an answer that does not sit right, select Explain.\n\nIf the explanation includes a citation, open it and read the passage, the same way you do in chat. If it has no citation, go back to chat with the same sources selected and ask for the passage behind that claim. The session result remembers progress so you can resume; it is not a course grade. The controls are at https://support.google.com/gemininotebook/answer/16958963.",
          whatYouShouldSee:
            "A marked card or a question with Explain open, and the source passage in view when a citation is there.",
          proTip:
            "In the external doc, note three Missed it! items with the source title. That list is tomorrow’s review.",
          imageDescription:
            "A card marked Missed it! with the Explain button, next to the source viewer on the passage.",
        },
        {
          title: "Move what you can defend into a doc and record the sources",
          content:
            "In the outside doc, write only what you opened in the passage: the term, your own sentence and the source. Gaps stay as [not in the sources]. List which sources were selected and the date. If you later update or delete a source, the help says Studio outputs made with it do not change on their own: https://support.google.com/gemininotebook/answer/16215270. To study that unit again, regenerate the guide or the cards with the sources already updated.\n\nExport to Docs is how you take the guide with you. You write the exam answers yourself, from that sheet. If the next step is explaining in your own words in a Project, the flow is chatgpt-projects-primer-flujo. If the block is one long PDF, the flow is claude-analizar-pdf.",
          whatYouShouldSee:
            "A doc with terms you can point to in the source, explicit gaps and the list of selected sources with a date.",
          warning:
            "Sharing the notebook gives viewer or editor access to the sources. Check Share before you pass on the guide link.",
          imageDescription:
            "An external doc with three terms, the source for each, and one [not in the sources] line.",
        },
      ],
      realUseCases: [
        {
          title: "This week’s unit",
          body: "Two PDFs and the notes Doc selected. A study guide for that unit and cards only for what you marked Missed it!.",
        },
        {
          title: "A lecture video plus the slides",
          body: "The chat citation opens the transcript or the slide text. The study sheet keeps what you read there.",
        },
        {
          title: "A shared course notebook",
          body: "The notebook holds the whole syllabus. Before you ask, you uncheck the other units and leave today’s reading.",
        },
      ],
      commonMistakes: [
        {
          title: "Leaving the whole course selected",
          body: "The reply mixes units. The Sources checkbox is this session’s syllabus.",
        },
        {
          title: "Memorizing the guide without opening a citation",
          body: "The reports help says the text can contain mistakes. The passage is the check.",
        },
        {
          title: "Treating the quiz as a course grade",
          body: "The result is for choosing which cards to repeat. The study sheet is the doc where you wrote the passage.",
        },
      ],
      conclusion:
        "Studying a syllabus in NotebookLM is a short cycle: this unit’s sources selected, Learning Guide, the citation opened in the passage, one reviewed study guide and a single review set (flashcards or a quiz). What you can defend lives in a doc, with the gaps written down.",
      nextSteps: [
        "If the notebook does not have the sources yet, continue with notebooklm-primer-briefing.",
        "To listen to the unit on the way, continue with notebooklm-audio-overview.",
        "For the rest of the course (practice in ChatGPT, a long chapter in Claude, or looking up what you do not have yet in Perplexity), open mejores-herramientas-ia-estudiar (/compare/mejores-herramientas-ia-estudiar).",
      ],
      takeaway:
        "Unit selected, citation opened in the passage, guide reviewed and one review set — the study sheet lives outside the notebook.",
    },
  },
};
