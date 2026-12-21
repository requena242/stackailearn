import type { Comparison } from "@/types/content";

export const comparisons: Comparison[] = [
  {
    slug: "chatgpt-vs-claude-vs-grok",
    toolSlugs: ["chatgpt", "claude", "grok"],
    updatedAt: "2026-08-22",
    copy: {
      es: {
        title: "ChatGPT vs Claude vs Grok",
        excerpt:
          "Tres asistentes de texto, tres temperamentos. Cuál elegir según la tarea.",
        verdict:
          "Si quieres el comodín con más integraciones, ChatGPT. Si el texto largo y el tono importan, Claude. Si necesitas pulso de actualidad y un estilo más directo, Grok. Muchos equipos usan dos: uno para redactar y otro para contrastar.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Tareas generales y ecosistema",
              "Escritura larga y documentos",
              "Actualidad y tono directo",
            ],
          },
          {
            label: "Calidad de prosa",
            values: ["Muy alta", "Excelente", "Alta, más informal"],
          },
          {
            label: "Fuentes / actualidad",
            values: ["Buena con búsqueda", "Buena bajo petición", "Muy buena"],
          },
          {
            label: "Código",
            values: ["Muy bueno", "Muy bueno", "Bueno"],
          },
          {
            label: "Plan de entrada",
            values: ["Gratis + Plus", "Gratis + Pro", "Gratis + planes xAI"],
          },
          {
            label: "Curva de aprendizaje",
            values: ["Baja", "Baja", "Baja"],
          },
        ],
      },
      en: {
        title: "ChatGPT vs Claude vs Grok",
        excerpt:
          "Three text assistants, three temperaments. Which one to pick by task.",
        verdict:
          "If you want the most connected generalist, ChatGPT. If long writing and tone matter, Claude. If you need a live news pulse and a more direct style, Grok. Many teams keep two: one to draft, one to challenge.",
        rows: [
          {
            label: "Best for",
            values: [
              "General work and ecosystem",
              "Long-form writing and documents",
              "Current events and direct tone",
            ],
          },
          {
            label: "Prose quality",
            values: ["Very high", "Excellent", "High, more informal"],
          },
          {
            label: "Sources / freshness",
            values: ["Good with search", "Good on request", "Very good"],
          },
          {
            label: "Coding",
            values: ["Very good", "Very good", "Good"],
          },
          {
            label: "Entry plan",
            values: ["Free + Plus", "Free + Pro", "Free + xAI plans"],
          },
          {
            label: "Learning curve",
            values: ["Low", "Low", "Low"],
          },
        ],
      },
    },
  },
  {
    slug: "cursor-vs-chatgpt-codigo",
    toolSlugs: ["cursor", "chatgpt"],
    updatedAt: "2026-08-21",
    copy: {
      es: {
        title: "Cursor vs ChatGPT para programar",
        excerpt:
          "Chat en el navegador o un agente dentro del repositorio. No resuelven el mismo problema.",
        verdict:
          "ChatGPT es excelente para diseñar, explicar y pegar snippets. Cursor gana cuando el cambio tiene que aterrizar en archivos reales del repo. La combinación habitual: pensar el enfoque en ChatGPT o Claude, aplicar y revisar en Cursor.",
        rows: [
          {
            label: "Contexto",
            values: ["El repo indexado", "Lo que pegas en el chat"],
          },
          {
            label: "Aplicar cambios",
            values: ["Diffs en el editor", "Copiar y pegar a mano"],
          },
          {
            label: "Mejor momento",
            values: ["Implementar y refactorizar", "Diseñar y desatascar"],
          },
          {
            label: "Riesgo",
            values: ["Agentes demasiado ambiciosos", "Código desconectado del repo"],
          },
          {
            label: "Precio típico",
            values: ["Suscripción de IDE", "Plus / Team"],
          },
        ],
      },
      en: {
        title: "Cursor vs ChatGPT for coding",
        excerpt:
          "A browser chat or an agent inside the repo. They do not solve the same problem.",
        verdict:
          "ChatGPT is excellent for designing, explaining and pasting snippets. Cursor wins when the change has to land in real repo files. The usual combo: think the approach in ChatGPT or Claude, apply and review in Cursor.",
        rows: [
          {
            label: "Context",
            values: ["The indexed repo", "Whatever you paste into the chat"],
          },
          {
            label: "Applying changes",
            values: ["Diffs in the editor", "Copy and paste by hand"],
          },
          {
            label: "Best moment",
            values: ["Implement and refactor", "Design and unblock"],
          },
          {
            label: "Risk",
            values: ["Over-ambitious agents", "Code disconnected from the repo"],
          },
          {
            label: "Typical price",
            values: ["IDE subscription", "Plus / Team"],
          },
        ],
      },
    },
  },
  {
    slug: "cursor-vs-claude-codigo",
    toolSlugs: ["cursor", "claude"],
    updatedAt: "2026-09-05",
    copy: {
      es: {
        title: "Cursor vs Claude para programar",
        excerpt:
          "Un agente en el repo o un chat con contexto largo. No resuelven el mismo paso del flujo.",
        verdict:
          "Cursor gana cuando el cambio tiene que aterrizar en archivos reales del repo: diffs, refactors y tests con el proyecto indexado. Claude gana para diseñar el enfoque, revisar un diff pegado con calma, leer varios archivos de golpe o mantener un proyecto con instrucciones persistentes. La combinación habitual: arquitectura y revisión en Claude (o Claude Projects), aplicar y pulir en Cursor.",
        rows: [
          {
            label: "Contexto",
            values: [
              "El repo indexado y archivos abiertos",
              "Lo que pegas, subes o guardas en un Project",
            ],
          },
          {
            label: "Aplicar cambios",
            values: ["Diffs en el editor", "Copiar y pegar a mano (o pegar en Cursor)"],
          },
          {
            label: "Mejor momento",
            values: [
              "Implementar, refactorizar y escribir tests",
              "Diseñar, desatascar y revisar código con calma",
            ],
          },
          {
            label: "Revisión de código",
            values: [
              "Diff visible; tú apruebas o rechazas",
              "Lectura larga y crítica en chat; muy bueno señalando riesgos",
            ],
          },
          {
            label: "Memoria del proyecto",
            values: [
              "Reglas del repo y memories del IDE",
              "Claude Projects: voz, restricciones y docs de referencia",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Agentes demasiado ambiciosos en un solo prompt",
              "Código generado desconectado del repo real",
            ],
          },
          {
            label: "Precio típico",
            values: ["Suscripción de IDE (Pro / Team)", "Gratis + Pro / Team"],
          },
        ],
        faq: [
          {
            q: "¿Puedo usar solo Claude para programar?",
            a: "Sí, si copias y pegas y el repo es pequeño. Cuando el cambio toca muchos archivos o quieres diffs revisables, Cursor ahorra errores de sincronización.",
          },
          {
            q: "¿Claude Projects sustituye a Cursor?",
            a: "No. Projects guarda contexto e instrucciones para el chat. Cursor aplica cambios en el repo. Muchos equipos diseñan en un Project y ejecutan en Cursor.",
          },
          {
            q: "¿Y ChatGPT?",
            a: "Para diseño rápido y snippets, ChatGPT y Claude se parecen. Claude suele ganar en revisiones largas y tono cuidado; Cursor sigue siendo quien toca el diff.",
          },
          {
            q: "¿Cuál es más barato?",
            a: "Claude tiene tier gratuito usable para preguntas puntuales. Cursor cobra por el IDE y el uso de agentes. La pregunta útil no es el precio sino si el entregable es un diff en el repo o un plan en el chat.",
          },
        ],
      },
      en: {
        title: "Cursor vs Claude for coding",
        excerpt:
          "An agent in the repo or a chat with long context. They do not replace the same step in the flow.",
        verdict:
          "Cursor wins when the change has to land in real repo files: diffs, refactors and tests with the project indexed. Claude wins for designing the approach, calmly reviewing a pasted diff, reading several files at once or keeping a project with persistent instructions. The usual combo: architecture and review in Claude (or Claude Projects), apply and polish in Cursor.",
        rows: [
          {
            label: "Context",
            values: [
              "The indexed repo and open files",
              "Whatever you paste, upload or store in a Project",
            ],
          },
          {
            label: "Applying changes",
            values: ["Diffs in the editor", "Copy and paste by hand (or paste into Cursor)"],
          },
          {
            label: "Best moment",
            values: [
              "Implement, refactor and write tests",
              "Design, unblock and review code with care",
            ],
          },
          {
            label: "Code review",
            values: [
              "Visible diff; you accept or reject",
              "Long, careful read in chat; very good at flagging risks",
            ],
          },
          {
            label: "Project memory",
            values: [
              "Repo rules and IDE memories",
              "Claude Projects: voice, constraints and reference docs",
            ],
          },
          {
            label: "Risk",
            values: [
              "Over-ambitious agents in one prompt",
              "Generated code disconnected from the real repo",
            ],
          },
          {
            label: "Typical price",
            values: ["IDE subscription (Pro / Team)", "Free + Pro / Team"],
          },
        ],
        faq: [
          {
            q: "Can I use only Claude for coding?",
            a: "Yes, if you copy and paste and the repo is small. When the change touches many files or you want reviewable diffs, Cursor saves sync mistakes.",
          },
          {
            q: "Do Claude Projects replace Cursor?",
            a: "No. Projects store context and instructions for the chat. Cursor applies changes in the repo. Many teams design in a Project and execute in Cursor.",
          },
          {
            q: "What about ChatGPT?",
            a: "For quick design and snippets, ChatGPT and Claude are similar. Claude usually wins on long reviews and careful tone; Cursor is still the one that touches the diff.",
          },
          {
            q: "Which one is cheaper?",
            a: "Claude has a free tier usable for one-off questions. Cursor charges for the IDE and agent usage. The useful question is not price but whether the deliverable is a diff in the repo or a plan in the chat.",
          },
        ],
      },
    },
  },
  {
    slug: "chatgpt-vs-perplexity",
    toolSlugs: ["chatgpt", "perplexity"],
    updatedAt: "2026-09-19",
    copy: {
      es: {
        title: "ChatGPT vs Perplexity",
        excerpt:
          "Redactar y pensar en un chat, o briefar con citas. No sustituyen el mismo paso del trabajo.",
        verdict:
          "Usa Perplexity para acotar hechos y abrir fuentes. Pasa a ChatGPT (o Claude) cuando toque redactar, variar tono o guardar el flujo. Si pegas el párrafo de Perplexity en un informe, estás publicando a un intermediario.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Email de 150 palabras, tres variantes de titular, brief interno que se repite cada martes",
              "«¿Qué dice la documentación oficial de X sobre Y?» con 3 enlaces que abres",
            ],
          },
          {
            label: "Fuentes",
            values: [
              "Búsqueda opcional; pide «marca [?] lo que no esté en mis notas»",
              "Citas en la respuesta; abre al menos dos y mira fecha y autor",
            ],
          },
          {
            label: "Prosa",
            values: [
              "Alta si el brief tiene formato, audiencia y límite de palabras",
              "Correcta para resumir; no sustituye a un editor de tono largo",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Cifra inventada que suena precisa («un 23 % de…»)",
              "Resumen que citas como si fuera el paper original",
            ],
          },
          {
            label: "Cuándo cambiar",
            values: [
              "Cuando ya tienes 3 hechos verificados y falta el párrafo final",
              "Cuando aún no sabes si la cifra tiene fuente primaria",
            ],
          },
          {
            label: "Plan de entrada",
            values: ["Gratis + Plus / Team (chatgpt.com)", "Gratis + Pro (perplexity.ai)"],
          },
        ],
        faq: [
          {
            q: "¿Puedo usar solo uno de los dos?",
            a: "Sí. Si solo escribes, ChatGPT basta. Si solo investigas una cifra o una fecha, Perplexity basta. El error es usar el mismo chat para las dos cosas y no abrir fuentes.",
          },
          {
            q: "¿Cuál posiciona mejor como «buscador con IA»?",
            a: "Perplexity se presenta como respuesta con citas. ChatGPT con búsqueda también cita, pero el hábito por defecto es redactar. Elige por el entregable, no por el marketing.",
          },
          {
            q: "¿Y Claude?",
            a: "Cuando el texto es largo y el tono importa, Claude suele ganar a los dos como editor. No sustituye a Perplexity para abrir fuentes.",
          },
        ],
      },
      en: {
        title: "ChatGPT vs Perplexity",
        excerpt:
          "Write and think in a chat, or brief with citations. They do not replace the same step.",
        verdict:
          "Use Perplexity to bound facts and open sources. Move to ChatGPT (or Claude) when you need to draft, vary tone or keep a repeatable flow. If you paste Perplexity's paragraph into a report, you are publishing an intermediary.",
        rows: [
          {
            label: "Best for",
            values: [
              "A 150-word email, three headline variants, an internal brief you repeat every Tuesday",
              "«What does X's official documentation say about Y?» with 3 links you open",
            ],
          },
          {
            label: "Sources",
            values: [
              "Optional search; ask it to «mark [?] anything not in my notes»",
              "Citations in the answer; open at least two and check date and author",
            ],
          },
          {
            label: "Prose",
            values: [
              "High if the brief has format, audience and a word limit",
              "Fine for summarising; it does not replace a long-form tone editor",
            ],
          },
          {
            label: "Risk",
            values: [
              "An invented figure that sounds precise («23 % of…»)",
              "A summary you cite as if it were the original paper",
            ],
          },
          {
            label: "When to switch",
            values: [
              "When you already have 3 verified facts and need the final paragraph",
              "When you still do not know whether the figure has a primary source",
            ],
          },
          {
            label: "Entry plan",
            values: ["Free + Plus / Team (chatgpt.com)", "Free + Pro (perplexity.ai)"],
          },
        ],
        faq: [
          {
            q: "Can I use only one of them?",
            a: "Yes. If you only write, ChatGPT is enough. If you only need a figure or a date, Perplexity is enough. The failure is using one chat for both and never opening sources.",
          },
          {
            q: "Which one is the better «AI search»?",
            a: "Perplexity presents itself as an answer with citations. ChatGPT with search also cites, but the default habit is drafting. Pick by the deliverable, not the marketing.",
          },
          {
            q: "What about Claude?",
            a: "When the piece is long and voice matters, Claude usually beats both as an editor. It does not replace Perplexity for opening sources.",
          },
        ],
      },
    },
  },
  {
    slug: "midjourney-vs-runway",
    toolSlugs: ["midjourney", "runway"],
    updatedAt: "2026-08-27",
    copy: {
      es: {
        title: "Midjourney vs Runway",
        excerpt:
          "Un still que se puede dirigir, o un clip corto. No resuelven el mismo fotograma.",
        verdict:
          "Empieza en Midjourney si el plano aún no existe. Pasa a Runway cuando el still ya aguanta y solo falta un gesto o una cámara. Si generas vídeo sobre un encuadre flojo, multiplicas el problema y quemas créditos. No elijas por «quién hace IA visual»: elige por si el entregable es una imagen o un prototipo de 4–8 segundos. Para el primer clip, runway-primer-clip; si solo comparas stills fijos, runway-vs-midjourney-stills.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Dirección de arte, moodboards y stills de campaña",
              "Clips de 4–8 s y prototipos de motion",
            ],
          },
          {
            label: "Unidad de trabajo",
            values: [
              "Un plano fijo que puedes variar y remixar",
              "Un still + una acción + una cámara",
            ],
          },
          {
            label: "Calidad que importa",
            values: [
              "Sujeto, luz y encuadre cuando el prompt está pensado",
              "El gesto; la física y las manos siguen fallando",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Minutos en prompts vagos y un look «bonito genérico»",
              "Créditos en tomas a ciegas; un clip «wow» no es un master",
            ],
          },
          {
            label: "Cuándo cambiar",
            values: [
              "Cuando el still ya se sostiene y quieres movimiento",
              "Cuando el plano base es flojo: vuelve al still, no apiles adjetivos",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "De pago (Basic / Standard / Pro / Mega)",
              "Gratis con créditos + Standard / Pro",
            ],
          },
          {
            label: "No lo uses para",
            values: [
              "Logos, texto nítido o UI pixel-perfect",
              "Un vídeo de 60 s para cliente final sin post",
            ],
          },
        ],
        faq: [
          {
            q: "¿Puedo saltarme Midjourney y generar el vídeo desde texto en Runway?",
            a: "Puedes. Suele salir más caro y más flojo. Si no controlas el plano en un still, el modelo de vídeo improvisa sujeto, luz y cámara a la vez. Un still dirigido (Midjourney o una foto real) reduce las variables.",
          },
          {
            q: "¿Runway sustituye a Midjourney para stills?",
            a: "No. Runway es motion. Midjourney está pensado para grids, variaciones y un estilo que puedes iterar. Si solo necesitas imágenes, no pagues créditos de vídeo.",
          },
          {
            q: "¿Sirve esta pareja para un anuncio de cliente?",
            a: "Sirve para moodboard y prototipo interno. El still o el clip «bonito» no limpian derechos de marca, de personas ni de estilo ajeno. El master de campaña sigue yendo a edición y a un rodaje si hace falta.",
          },
        ],
      },
      en: {
        title: "Midjourney vs Runway",
        excerpt:
          "A still you can direct, or a short clip. They do not solve the same frame.",
        verdict:
          "Start in Midjourney if the shot does not exist yet. Move to Runway when the still already holds and you only need a gesture or a camera move. If you generate video on a weak frame, you multiply the problem and burn credits. Do not pick by «who does visual AI»: pick by whether the deliverable is an image or a 4–8 second prototype. For your first clip, runway-primer-clip; if you only compare fixed stills, runway-vs-midjourney-stills.",
        rows: [
          {
            label: "Best for",
            values: [
              "Art direction, moodboards and campaign stills",
              "4–8 s clips and motion prototypes",
            ],
          },
          {
            label: "Unit of work",
            values: [
              "A locked frame you can vary and remix",
              "A still + one action + one camera",
            ],
          },
          {
            label: "Quality that matters",
            values: [
              "Subject, light and framing when the prompt is thought through",
              "The gesture; physics and hands still fail",
            ],
          },
          {
            label: "Risk",
            values: [
              "Minutes on vague prompts and a generic pretty look",
              "Credits on blind takes; a «wow» clip is not a master",
            ],
          },
          {
            label: "When to switch",
            values: [
              "When the still already holds and you want motion",
              "When the base frame is weak: go back to the still, do not stack adjectives",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Paid (Basic / Standard / Pro / Mega)",
              "Free credits + Standard / Pro",
            ],
          },
          {
            label: "Do not use it for",
            values: [
              "Logos, sharp type or pixel-perfect UI",
              "A 60 s film for a final client with no post",
            ],
          },
        ],
        faq: [
          {
            q: "Can I skip Midjourney and generate the video from text in Runway?",
            a: "You can. It is usually more expensive and weaker. If you do not lock the shot as a still, the video model improvises subject, light and camera at once. A directed still (Midjourney or a real photo) cuts the variables.",
          },
          {
            q: "Does Runway replace Midjourney for stills?",
            a: "No. Runway is motion. Midjourney is built for grids, variations and a style you can iterate. If you only need images, do not spend video credits.",
          },
          {
            q: "Is this pair enough for a client ad?",
            a: "It is enough for a moodboard and an internal prototype. A pretty still or clip does not clear brand, likeness or someone else’s style. The campaign master still goes to an editor — and to a shoot if you need one.",
          },
        ],
      },
    },
  },
  {
    slug: "grok-bot-vs-hermes-agent",
    toolSlugs: ["grok-bot", "hermes-agent"],
    updatedAt: "2026-08-28",
    copy: {
      es: {
        title: "Grok Bot vs Hermes Agent",
        excerpt:
          "Un teammate con ordenador en la nube, o un agente CLI en tu máquina. No es grok.com contra un chat.",
        verdict:
          "Elige Grok Bot si el trabajo debe terminar en apps web reales (mail, docs, un panel) y quieres un compañero con memoria y un Agent Computer compartido. Elige Hermes si vives en la terminal, quieres el agente en tu propio hardware y aceptas montar proveedor y gateway tú. Grok Bot no es el chat de grok.com ni el Grok de X: es un teammate de pago con onboarding en cursor.com/bot/onboarding. Hermes es software libre en hermes-agent.nousresearch.com; el modelo lo pagas aparte.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Delegar un oficio que acaba en herramientas reales",
              "Un agente en tu terminal con archivos y shell locales",
            ],
          },
          {
            label: "Dónde vive",
            values: [
              "Ordenador en la nube (navegador, archivos, terminal)",
              "Tu máquina; gateway a Telegram/Slack después",
            ],
          },
          {
            label: "Memoria y oficio",
            values: [
              "Bot con nombre, instrucciones y memoria por rol",
              "Hilos en CLI; tú defines modelo y herramientas",
            ],
          },
          {
            label: "Logins y control",
            values: [
              "Tú entras en Agent Computer (2FA, CAPTCHA); sesión compartida",
              "Tus credenciales de API o modelo local en tu box",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Sin oficio claro, improvisa y ensucia la máquina compartida",
              "Gateway o cron antes de que el chat funcione = bot mudo",
            ],
          },
          {
            label: "Cuándo cambiar",
            values: [
              "Cuando el trabajo es código en tu repo local, no en la nube",
              "Cuando necesitas un navegador remoto y handoffs con revisión",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "SuperGrok Plus/Heavy o Cursor Pro+/Ultra/Teams",
              "Gratis el agente; pagas proveedor del modelo o hardware local",
            ],
          },
        ],
        faq: [
          {
            q: "¿Grok Bot es lo mismo que grok.com?",
            a: "No. grok.com es un chat de texto. Grok Bot es un teammate con un ordenador en la nube. Si solo quieres preguntar algo, no instales el bot.",
          },
          {
            q: "¿Hermes sustituye a Grok Bot?",
            a: "No en apps web. Hermes opera en tu terminal y en tus archivos. Si el entregable es un informe en Google Docs o un panel de admin, Grok Bot está pensado para eso. Si el entregable es un script, un diff o un bot en Telegram, Hermes encaja mejor.",
          },
          {
            q: "¿Cuál es más barato?",
            a: "Hermes no tiene plan propio: pagas el modelo o corres local. Grok Bot exige un plan de Cursor/xAI y no tiene tier gratuito. La comparación no es «gratis vs de pago» sino «¿quieres un teammate en la nube o un agente en tu máquina?».",
          },
        ],
      },
      en: {
        title: "Grok Bot vs Hermes Agent",
        excerpt:
          "A teammate with a cloud computer, or a CLI agent on your machine. Not grok.com vs a chat.",
        verdict:
          "Pick Grok Bot when the work must finish in real web apps (mail, docs, an admin panel) and you want a teammate with memory and a shared Agent Computer. Pick Hermes when you live in the terminal, want the agent on your own hardware and will wire up provider and gateway yourself. Grok Bot is not the grok.com chat or the Grok on X: it is a paid teammate with onboarding at cursor.com/bot/onboarding. Hermes is free software at hermes-agent.nousresearch.com; you pay for the model separately.",
        rows: [
          {
            label: "Best for",
            values: [
              "Delegating a job that ends in real tools",
              "An agent in your terminal with local files and shell",
            ],
          },
          {
            label: "Where it lives",
            values: [
              "Cloud computer (browser, files, terminal)",
              "Your machine; Telegram/Slack gateway later",
            ],
          },
          {
            label: "Memory and job",
            values: [
              "Named bot with instructions and per-role memory",
              "CLI threads; you pick model and tools",
            ],
          },
          {
            label: "Logins and control",
            values: [
              "You sign in via Agent Computer (2FA, CAPTCHA); shared session",
              "Your API credentials or local model on your box",
            ],
          },
          {
            label: "Risk",
            values: [
              "Without a clear job, it improvises and dirties the shared machine",
              "Gateway or cron before chat works = a mute bot",
            ],
          },
          {
            label: "When to switch",
            values: [
              "When the work is code in your local repo, not in the cloud",
              "When you need a remote browser and handoffs with a review point",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "SuperGrok Plus/Heavy or Cursor Pro+/Ultra/Teams",
              "Agent is free; you pay the model provider or local hardware",
            ],
          },
        ],
        faq: [
          {
            q: "Is Grok Bot the same as grok.com?",
            a: "No. grok.com is a text chat. Grok Bot is a teammate with a cloud computer. If you only want to ask a question, do not install the bot.",
          },
          {
            q: "Does Hermes replace Grok Bot?",
            a: "Not for web apps. Hermes runs in your terminal and on your files. If the deliverable is a report in Google Docs or an admin panel, Grok Bot is built for that. If the deliverable is a script, a diff or a Telegram bot, Hermes fits better.",
          },
          {
            q: "Which one is cheaper?",
            a: "Hermes has no plan of its own: you pay for the model or run local. Grok Bot requires a Cursor/xAI plan and has no free tier. The comparison is not «free vs paid» but «do you want a cloud teammate or an agent on your machine?».",
          },
        ],
      },
    },
  },
  {
    slug: "mejores-herramientas-ia-escribir",
    toolSlugs: ["chatgpt", "claude", "notion-ai"],
    updatedAt: "2026-09-03",
    copy: {
      es: {
        title: "Mejores herramientas de IA para escribir (2026)",
        excerpt:
          "ChatGPT, Claude y Notion AI cubren tres sitios distintos del flujo de escritura. Cuál encaja según dónde empiezas el texto.",
        verdict:
          "Para borradores rápidos, variar tono y un comodín que aguanta casi cualquier tarea, ChatGPT. Para artículos largos, informes y un tono cuidado, Claude. Para escribir donde ya viven tus notas, actas y wikis, Notion AI. Muchos equipos combinan dos: Claude o ChatGPT para el primer borrador y Notion AI para pulir dentro del documento compartido.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Borradores, ideación y tareas variadas",
              "Texto largo, edición y tono consistente",
              "Escribir dentro de páginas y bases de datos",
            ],
          },
          {
            label: "Calidad de prosa",
            values: ["Muy alta", "Excelente en piezas largas", "Buena; depende del contexto de la página"],
          },
          {
            label: "Dónde trabajas",
            values: ["Chat en navegador o app", "Chat en navegador o app", "Dentro de Notion, junto a tus docs"],
          },
          {
            label: "Contexto de documentos",
            values: [
              "Lo que pegas o subes al chat",
              "Lo que pegas; muy bueno con archivos largos",
              "Lee la página, la base y el workspace",
            ],
          },
          {
            label: "Colaboración",
            values: [
              "Compartir chat o exportar texto",
              "Compartir chat o exportar texto",
              "Comentarios, permisos y wiki en el mismo sitio",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Texto fluido que inventa con naturalidad",
              "Puede alargar sin aportar si el briefing es vago",
              "Resume bien, pero no sustituye un editor dedicado",
            ],
          },
          {
            label: "Plan de entrada",
            values: ["Gratis + Plus / Team", "Gratis + Pro", "Incluido en planes Business / Plus de Notion"],
          },
        ],
        faq: [
          {
            q: "¿Puedo usar solo una de las tres?",
            a: "Sí. Si solo redactas en un chat, ChatGPT o Claude bastan. Si tu fuente de verdad ya es Notion, Notion AI evita copiar y pegar. El error es elegir por marketing y no por dónde empieza tu texto.",
          },
          {
            q: "¿Notion AI sustituye a ChatGPT o Claude?",
            a: "No del todo. Notion AI gana cuando el borrador vive en una página compartida. Para idear desde cero, variar estilos o trabajar fuera de Notion, un chat dedicado sigue siendo más flexible.",
          },
          {
            q: "¿Cuál es mejor para textos largos?",
            a: "Claude suele ganar en artículos, informes y edición de tono en piezas de varias páginas. ChatGPT también aguanta, pero Claude destaca cuando el briefing pide voz y estructura. Notion AI ayuda a resumir y reescribir bloques dentro de un doc existente.",
          },
          {
            q: "¿Son gratuitas?",
            a: "Las tres tienen tier gratuito o prueba limitada, pero el uso serio de escritura suele pedir un plan de pago: Plus o Team en ChatGPT, Pro en Claude, y un plan de Notion con IA incluida o como add-on según tu workspace.",
          },
        ],
      },
      en: {
        title: "Best AI writing tools (2026)",
        excerpt:
          "ChatGPT, Claude and Notion AI cover three different spots in the writing flow. Which one fits depends on where your text starts.",
        verdict:
          "For quick drafts, tone shifts and a generalist that handles almost any task, ChatGPT. For long articles, reports and careful voice, Claude. For writing where your notes, minutes and wikis already live, Notion AI. Many teams combine two: Claude or ChatGPT for the first draft, Notion AI to polish inside the shared document.",
        rows: [
          {
            label: "Best for",
            values: [
              "Drafts, ideation and varied tasks",
              "Long-form copy, editing and consistent tone",
              "Writing inside pages and databases",
            ],
          },
          {
            label: "Prose quality",
            values: ["Very high", "Excellent on long pieces", "Good; depends on page context"],
          },
          {
            label: "Where you work",
            values: ["Browser or app chat", "Browser or app chat", "Inside Notion, next to your docs"],
          },
          {
            label: "Document context",
            values: [
              "Whatever you paste or upload to the chat",
              "Whatever you paste; very good with long files",
              "Reads the page, database and workspace",
            ],
          },
          {
            label: "Collaboration",
            values: [
              "Share the chat or export text",
              "Share the chat or export text",
              "Comments, permissions and wiki in one place",
            ],
          },
          {
            label: "Risk",
            values: [
              "Fluent text that invents smoothly",
              "Can pad without adding if the brief is vague",
              "Summarizes well, but is not a dedicated editor",
            ],
          },
          {
            label: "Entry plan",
            values: ["Free + Plus / Team", "Free + Pro", "Included in Notion Business / Plus plans"],
          },
        ],
        faq: [
          {
            q: "Can I use only one of the three?",
            a: "Yes. If you only draft in a chat, ChatGPT or Claude is enough. If your source of truth is already Notion, Notion AI saves copy-paste. The mistake is picking by marketing instead of where your text starts.",
          },
          {
            q: "Does Notion AI replace ChatGPT or Claude?",
            a: "Not entirely. Notion AI wins when the draft lives in a shared page. For ideation from scratch, style shifts or work outside Notion, a dedicated chat stays more flexible.",
          },
          {
            q: "Which one is best for long-form writing?",
            a: "Claude usually wins on articles, reports and tone editing across several pages. ChatGPT also holds up, but Claude stands out when the brief asks for voice and structure. Notion AI helps summarize and rewrite blocks inside an existing doc.",
          },
          {
            q: "Are they free?",
            a: "All three have a free tier or limited trial, but serious writing usually needs a paid plan: Plus or Team on ChatGPT, Pro on Claude, and a Notion plan with AI included or as an add-on depending on your workspace.",
          },
        ],
      },
    },
  },
  {
    slug: "perplexity-vs-chatgpt-busqueda",
    toolSlugs: ["perplexity", "chatgpt"],
    updatedAt: "2026-09-06",
    copy: {
      es: {
        title: "Perplexity vs ChatGPT búsqueda",
        excerpt:
          "Dos formas de buscar con IA: uno nace como buscador con citas, el otro como chat que puede buscar. No compiten en la misma pantalla mental.",
        verdict:
          "Para una pregunta acotada con fuentes que vas a abrir, Perplexity gana: la interfaz empuja a citar y a seguir enlaces. ChatGPT con búsqueda sirve cuando ya estás en un hilo de redacción y solo necesitas contrastar un dato sin cambiar de herramienta. El fallo habitual: leer el resumen como si fuera la fuente y no abrir dos citas antes de decidir.",
        rows: [
          {
            label: "Mejor como buscador",
            values: [
              "Respuesta con referencias numeradas; el flujo es buscar → abrir → decidir",
              "Búsqueda dentro del chat; útil si ya redactas en el mismo hilo",
            ],
          },
          {
            label: "Citas visibles",
            values: [
              "Siempre en la respuesta; difícil ignorarlas",
              "Aparecen, pero el texto largo las entierra si no las buscas",
            ],
          },
          {
            label: "UX de búsqueda",
            values: [
              "Página de pregunta única; historial de consultas de investigación",
              "Ventana de chat; la búsqueda es un modo, no el producto entero",
            ],
          },
          {
            label: "Modos / enfoque",
            values: [
              "Focus (All, Academic, Writing, etc.) acota el tipo de fuente",
              "Búsqueda web on/off; sin perfiles tan explícitos de fuente",
            ],
          },
          {
            label: "Formato de respuesta",
            values: [
              "Resumen denso con párrafos cortos y notas al pie",
              "Prosa conversacional; más fácil confundir opinión con hecho",
            ],
          },
          {
            label: "Riesgo principal",
            values: [
              "Resumen que parece verificado porque lleva números de cita",
              "Texto fluido que cita mal o mezcla fuente con inferencia",
            ],
          },
          {
            label: "Hábito que importa",
            values: [
              "Abrir al menos dos fuentes antes de copiar un dato",
              "Pedir explícitamente «solo lo que aparece en fuentes» y revisar enlaces",
            ],
          },
          {
            label: "Cuándo cambiar",
            values: [
              "Cuando ya tienes hechos y toca redactar, variar tono o iterar borrador",
              "Cuando la pregunta es solo «¿qué dicen las fuentes?» y no un entregable",
            ],
          },
        ],
        faq: [
          {
            q: "¿ChatGPT con búsqueda sustituye a Perplexity?",
            a: "Para una consulta puntual dentro de un hilo de escritura, a menudo sí. Si tu trabajo es investigar varias preguntas seguidas y comparar fuentes, la UX de Perplexity ahorra fricción: menos scroll, más citas visibles.",
          },
          {
            q: "¿Tengo que abrir todas las citas?",
            a: "No todas, pero sí al menos dos en temas donde te importe la precisión. Las citas son punteros, no garantía: a veces el enlace no respalda la frase que lo acompaña.",
          },
          {
            q: "¿Para qué sirven los modos Focus de Perplexity?",
            a: "Acotan el tipo de fuente: académico prioriza papers, Writing prioriza guías editoriales, etc. No sustituyen abrir el enlace, pero reducen ruido cuando sabes qué clase de evidencia buscas.",
          },
          {
            q: "¿Cuándo usar búsqueda en ChatGPT en lugar de Perplexity?",
            a: "Cuando ya tienes contexto en el chat (borrador, instrucciones, tono) y solo necesitas verificar una cifra, una fecha o un nombre. Cambia a Perplexity cuando la investigación es el paso principal, no un paréntesis.",
          },
        ],
      },
      en: {
        title: "Perplexity vs ChatGPT search",
        excerpt:
          "Two ways to search with AI: one built as a cited search engine, the other as a chat that can search. They do not compete on the same mental screen.",
        verdict:
          "For a bounded question with sources you will actually open, Perplexity wins: the interface pushes citations and follow-up links. ChatGPT with search fits when you are already in a drafting thread and only need to cross-check a fact without switching tools. The usual failure: reading the summary as if it were the source and not opening two citations before deciding.",
        rows: [
          {
            label: "Best as a search engine",
            values: [
              "Answer with numbered references; the flow is search → open → decide",
              "Search inside the chat; useful when you already draft in the same thread",
            ],
          },
          {
            label: "Visible citations",
            values: [
              "Always in the answer; hard to ignore them",
              "They appear, but long prose buries them unless you look",
            ],
          },
          {
            label: "Search UX",
            values: [
              "Single-question page; history of research queries",
              "Chat window; search is a mode, not the whole product",
            ],
          },
          {
            label: "Modes / focus",
            values: [
              "Focus (All, Academic, Writing, etc.) narrows source type",
              "Web search on/off; no equally explicit source profiles",
            ],
          },
          {
            label: "Answer format",
            values: [
              "Dense summary with short paragraphs and footnotes",
              "Conversational prose; easier to mix opinion with fact",
            ],
          },
          {
            label: "Main risk",
            values: [
              "A summary that looks verified because it has citation numbers",
              "Fluent text that cites poorly or blends source with inference",
            ],
          },
          {
            label: "Habit that matters",
            values: [
              "Open at least two sources before copying a figure",
              "Ask explicitly for «only what appears in sources» and check links",
            ],
          },
          {
            label: "When to switch",
            values: [
              "When you already have facts and need to draft, shift tone or iterate",
              "When the question is only «what do sources say?» and not a deliverable",
            ],
          },
        ],
        faq: [
          {
            q: "Does ChatGPT with search replace Perplexity?",
            a: "For a one-off check inside a writing thread, often yes. If your job is several research questions in a row and comparing sources, Perplexity's UX saves friction: less scrolling, more visible citations.",
          },
          {
            q: "Do I have to open every citation?",
            a: "Not all of them, but at least two on topics where precision matters. Citations are pointers, not proof: sometimes the link does not support the sentence it sits next to.",
          },
          {
            q: "What are Perplexity Focus modes for?",
            a: "They narrow source type: Academic prioritizes papers, Writing prioritizes editorial guides, and so on. They do not replace opening the link, but they cut noise when you know what kind of evidence you need.",
          },
          {
            q: "When should I use ChatGPT search instead of Perplexity?",
            a: "When you already have context in the chat (draft, instructions, tone) and only need to verify a figure, date or name. Switch to Perplexity when research is the main step, not a parenthesis.",
          },
        ],
      },
    },
  },
  {
    slug: "mejor-ia-imagenes",
    toolSlugs: ["midjourney", "runway"],
    updatedAt: "2026-09-08",
    copy: {
      es: {
        title: "Mejor IA para imágenes (2026)",
        excerpt:
          "Midjourney y Runway generan imágenes, pero no con el mismo objetivo. En 2026, uno está hecho para stills; el otro, para que un still se mueva.",
        verdict:
          "Para imágenes fijas en 2026 — moodboards, concept art, stills de campaña, variaciones de estilo — Midjourney gana: el producto entero gira en torno al plano. Runway puede sacar stills, pero su interfaz y sus créditos están pensados para vídeo; úsalo para imágenes solo si ya trabajas en Runway y necesitas un frame de partida antes de animar. Si tu entregable es una imagen, no pagues el impuesto de un motor de motion.",
        rows: [
          {
            label: "Mejor para stills",
            values: [
              "Dirección de arte, moodboards y conceptos de campaña",
              "Frames de partida para un clip de 4–8 s",
            ],
          },
          {
            label: "Calidad de imagen fija",
            values: [
              "Muy alta: sujeto, luz y encuadre cuando el prompt está dirigido",
              "Aceptable como boceto; no compite con un motor de still dedicado",
            ],
          },
          {
            label: "Control creativo",
            values: [
              "Aspect ratio, stylize, referencias (--sref), variaciones y remix",
              "Prompt de texto o imagen; menos herramientas para iterar un look",
            ],
          },
          {
            label: "Iteración de estilo",
            values: [
              "Grids, variaciones y moodboards en minutos",
              "Cada intento compite con créditos de vídeo en la misma cuenta",
            ],
          },
          {
            label: "Flujo típico",
            values: [
              "Prompt → grid → elegir → variar → exportar still",
              "Still (propio o importado) → animar → el still es un paso intermedio",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Look «bonito genérico» si el prompt es vago",
              "Gastar créditos de vídeo en una imagen que Midjourney haría mejor y más barato",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "De pago (Basic / Standard / Pro / Mega)",
              "Gratis con créditos + Standard / Pro",
            ],
          },
          {
            label: "No lo uses para",
            values: [
              "Logos, texto nítido o UI pixel-perfect",
              "Un catálogo de stills de campaña sin pasar por un motor de imagen",
            ],
          },
        ],
        faq: [
          {
            q: "¿Runway puede sustituir a Midjourney para imágenes?",
            a: "Para un frame suelto, no. Runway genera stills, pero la calidad, la iteración y el coste por imagen favorecen a Midjourney cuando el entregable es una foto o un concepto fijo. Runway entra cuando ese still ya va a moverse.",
          },
          {
            q: "¿Necesito las dos si solo quiero imágenes?",
            a: "No. Si no vas a animar, Midjourney basta. Añade Runway solo cuando tengas un still que aguanta y quieras probar un gesto o una cámara antes de un rodaje.",
          },
          {
            q: "¿Cuál es mejor para un moodboard de 20 imágenes?",
            a: "Midjourney. Los grids, las variaciones y el stylize están pensados para explorar un look en serie. En Runway cada imagen compite con el presupuesto de clips.",
          },
          {
            q: "¿Sirven para un anuncio de cliente?",
            a: "Sirven para concepto interno y prototipo. El still o el frame no resuelven derechos de marca, de personas ni de estilo ajeno. El master de campaña sigue yendo a edición y, si hace falta, a rodaje.",
          },
        ],
      },
      en: {
        title: "Best AI for images (2026)",
        excerpt:
          "Midjourney and Runway both generate images, but not with the same goal. In 2026, one is built for stills; the other, to make a still move.",
        verdict:
          "For fixed images in 2026 — moodboards, concept art, campaign stills, style variations — Midjourney wins: the whole product revolves around the frame. Runway can output stills, but its interface and credits are built for video; use it for images only if you already work in Runway and need a starting frame before animating. If your deliverable is an image, do not pay the motion-engine tax.",
        rows: [
          {
            label: "Best for stills",
            values: [
              "Art direction, moodboards and campaign concepts",
              "Starting frames for a 4–8 s clip",
            ],
          },
          {
            label: "Fixed-image quality",
            values: [
              "Very high: subject, light and framing when the prompt is directed",
              "Fine as a sketch; does not compete with a dedicated still engine",
            ],
          },
          {
            label: "Creative control",
            values: [
              "Aspect ratio, stylize, references (--sref), variations and remix",
              "Text or image prompt; fewer tools to iterate a look",
            ],
          },
          {
            label: "Style iteration",
            values: [
              "Grids, variations and moodboards in minutes",
              "Each attempt competes with video credits in the same account",
            ],
          },
          {
            label: "Typical flow",
            values: [
              "Prompt → grid → pick → vary → export still",
              "Still (own or imported) → animate → the still is an intermediate step",
            ],
          },
          {
            label: "Risk",
            values: [
              "Generic pretty look if the prompt is vague",
              "Spending video credits on an image Midjourney would do better and cheaper",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Paid (Basic / Standard / Pro / Mega)",
              "Free with credits + Standard / Pro",
            ],
          },
          {
            label: "Do not use for",
            values: [
              "Logos, sharp text or pixel-perfect UI",
              "A campaign still catalog without going through an image engine",
            ],
          },
        ],
        faq: [
          {
            q: "Can Runway replace Midjourney for images?",
            a: "For a standalone frame, no. Runway generates stills, but quality, iteration and cost per image favor Midjourney when the deliverable is a fixed photo or concept. Runway enters when that still is about to move.",
          },
          {
            q: "Do I need both if I only want images?",
            a: "No. If you are not animating, Midjourney is enough. Add Runway only when you have a still that holds and want to test a gesture or camera move before a shoot.",
          },
          {
            q: "Which one is better for a 20-image moodboard?",
            a: "Midjourney. Grids, variations and stylize are built to explore a look in series. In Runway each image competes with your clip budget.",
          },
          {
            q: "Are they good for a client ad?",
            a: "They work for internal concept and prototype. A still or frame does not clear brand, likeness or third-party style rights. The campaign master still goes to edit and, if needed, to a shoot.",
          },
        ],
      },
    },
  },
  {
    slug: "runway-vs-midjourney-stills",
    toolSlugs: ["runway", "midjourney"],
    updatedAt: "2026-09-13",
    copy: {
      es: {
        title: "Runway vs Midjourney para stills",
        excerpt:
          "Solo imágenes fijas: product shots, key art, stills de campaña y concept art. Sin clips ni motion.",
        verdict:
          "Si el entregable es un still — product shot, keyframe de referencia, pieza de marketing o concept art que no se va a animar — Midjourney gana: grids, variaciones y export en alta resolución están pensados para eso. Runway puede sacar un frame, pero cada intento compite con créditos de vídeo y la iteración de look es más lenta. Usa Runway para stills solo cuando ya tienes un proyecto de motion abierto y necesitas un frame de partida en la misma sesión antes de animar; para un catálogo de imágenes fijas, no mezcles motores. Si el plan incluye animar el keyframe, midjourney-vs-runway y luego runway-primer-clip.",
        rows: [
          {
            label: "Product shots",
            values: [
              "Aceptable como boceto; poca iteración de encuadre y luz",
              "Muy alto: sujeto, material y fondo cuando el prompt describe el plano",
            ],
          },
          {
            label: "Key art y stills de campaña",
            values: [
              "Un frame suelto; no hay moodboard ni serie coherente",
              "Grids, variaciones y --sref para un look de campaña en serie",
            ],
          },
          {
            label: "Concept art",
            values: [
              "Rápido para una idea; calidad inferior a un motor de imagen",
              "Exploración de estilo, cámara y paleta en minutos",
            ],
          },
          {
            label: "Export del still final",
            values: [
              "Frame extraído del flujo de vídeo; resolución limitada al modelo",
              "Upscale y descarga en alta resolución desde el grid",
            ],
          },
          {
            label: "Iteración por entregable",
            values: [
              "Cada imagen gasta créditos compartidos con Gen-3 y motion",
              "Remix, vary region y variaciones sin «impuesto» de vídeo",
            ],
          },
          {
            label: "Keyframe antes de animar",
            values: [
              "Nativo: el still vive en el mismo proyecto que el clip",
              "Mejor still, pero hay que importar el PNG a Runway después",
            ],
          },
          {
            label: "Riesgo en un brief de stills",
            values: [
              "Presupuesto de vídeo quemado en imágenes que no se animarán",
              "Look genérico si el prompt es vago; minutos en refinamiento",
            ],
          },
          {
            label: "No lo uses para",
            values: [
              "Un catálogo de 30 product shots sin pasar por motion",
              "Un clip de 4–8 s (hay otra comparativa para eso)",
            ],
          },
        ],
        faq: [
          {
            q: "¿Runway sirve para product shots de e-commerce?",
            a: "Para un boceto interno, sí. Para un catálogo de stills finales, no compite: la iteración de encuadre, material y fondo es más barata y rápida en Midjourney, y el export en alta resolución está pensado para imágenes, no para extraer un frame de un motor de vídeo.",
          },
          {
            q: "¿Cuál uso para key art de un spot que luego se animará?",
            a: "Genera el key art en Midjourney: controlas luz, encuadre y estilo. Importa el PNG a Runway solo cuando el still ya aguanta y quieres probar un gesto o una cámara. No generes el key art directamente en Runway salvo que sea un prototipo de un solo frame.",
          },
          {
            q: "¿Puedo hacer concept art solo con Runway?",
            a: "Puedes, pero pagarás créditos de vídeo por cada exploración. Midjourney está hecho para variar un concepto en grid: misma escena, distinta cámara, distinto stylize. Para concept art que no se anima, ese flujo gana.",
          },
          {
            q: "¿En qué se diferencia de la comparativa general Midjourney vs Runway?",
            a: "La comparativa general cubre still + clip y cuándo pasar de imagen a motion. Esta página solo compara cuando el entregable es una imagen fija: product shot, key art, still de campaña o concept art. Si tu plan incluye vídeo, empieza aquí para el still y luego mira la otra para el clip.",
          },
        ],
      },
      en: {
        title: "Runway vs Midjourney for stills",
        excerpt:
          "Fixed images only: product shots, key art, campaign stills and concept art. No clips or motion.",
        verdict:
          "If the deliverable is a still — product shot, reference keyframe, marketing frame or concept art that will not be animated — Midjourney wins: grids, variations and high-res export are built for that. Runway can output a frame, but each attempt competes with video credits and look iteration is slower. Use Runway for stills only when you already have a motion project open and need a starting frame in the same session before animating; for a catalog of fixed images, do not mix engines. If you will animate the keyframe, read midjourney-vs-runway then runway-primer-clip.",
        rows: [
          {
            label: "Product shots",
            values: [
              "Fine as a sketch; little iteration on framing and light",
              "Very high: subject, material and background when the prompt describes the shot",
            ],
          },
          {
            label: "Key art and campaign stills",
            values: [
              "A loose frame; no moodboard or coherent series",
              "Grids, variations and --sref for a campaign look in series",
            ],
          },
          {
            label: "Concept art",
            values: [
              "Fast for one idea; quality below a dedicated image engine",
              "Style, camera and palette exploration in minutes",
            ],
          },
          {
            label: "Final still export",
            values: [
              "Frame pulled from the video flow; resolution capped by the model",
              "Upscale and high-res download from the grid",
            ],
          },
          {
            label: "Iteration per deliverable",
            values: [
              "Each image spends credits shared with Gen-3 and motion",
              "Remix, vary region and variations with no video tax",
            ],
          },
          {
            label: "Keyframe before animating",
            values: [
              "Native: the still lives in the same project as the clip",
              "Better still, but you must import the PNG into Runway after",
            ],
          },
          {
            label: "Risk on a stills brief",
            values: [
              "Video budget burned on images that will never be animated",
              "Generic look if the prompt is vague; minutes on refinement",
            ],
          },
          {
            label: "Do not use for",
            values: [
              "A 30-shot product catalog with no motion pass",
              "A 4–8 s clip (there is another comparison for that)",
            ],
          },
        ],
        faq: [
          {
            q: "Is Runway good for e-commerce product shots?",
            a: "For an internal sketch, yes. For a catalog of final stills, it does not compete: framing, material and background iteration is cheaper and faster in Midjourney, and high-res export is built for images, not for pulling a frame from a video engine.",
          },
          {
            q: "Which one for key art on a spot that will be animated later?",
            a: "Generate the key art in Midjourney: you control light, framing and style. Import the PNG into Runway only when the still already holds and you want to test a gesture or camera move. Do not generate key art directly in Runway unless it is a one-off single-frame prototype.",
          },
          {
            q: "Can I do concept art with Runway only?",
            a: "You can, but you will spend video credits on every exploration. Midjourney is built to vary a concept in a grid: same scene, different camera, different stylize. For concept art that will not be animated, that flow wins.",
          },
          {
            q: "How is this different from the general Midjourney vs Runway comparison?",
            a: "The general comparison covers still + clip and when to move from image to motion. This page only compares when the deliverable is a fixed image: product shot, key art, campaign still or concept art. If your plan includes video, start here for the still, then read the other for the clip.",
          },
        ],
      },
    },
  },
  {
    slug: "grok-vs-chatgpt",
    toolSlugs: ["grok", "chatgpt"],
    updatedAt: "2026-09-10",
    copy: {
      es: {
        title: "Grok vs ChatGPT",
        excerpt:
          "Dos chats generalistas con temperamentos distintos: uno apuesta por pulso de actualidad y tono directo; el otro por ecosistema, GPTs e integraciones.",
        verdict:
          "Elige Grok (grok.com) cuando quieras una primera lectura de algo reciente, un contraste rápido de titulares o un tono más seco sin montar un flujo. Elige ChatGPT cuando el trabajo es repetible (GPTs, proyectos), cuando necesitas el comodín con más plugins e integraciones, o cuando el entregable es redacción, código o brainstorming con variantes. Muchos equipos mantienen ChatGPT como base y abren Grok para contrastar actualidad — no para sustituir todo el ecosistema. No confundas Grok con Grok Bot: el bot con ordenador es otra ficha. Primer flujo en cada chat: grok-primer-flujo y chatgpt-primeros-pasos; para Projects en ChatGPT, chatgpt-projects-primer-flujo; para el teammate, grok-bot-primer-teammate.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Pulso de actualidad, titulares recientes y contraste rápido",
              "Tareas generales, flujos repetibles y trabajo diario de redacción",
            ],
          },
          {
            label: "Tono y estilo",
            values: [
              "Más directo e informal; menos «corporativo»",
              "Conversacional y adaptable; fácil de briefar por audiencia",
            ],
          },
          {
            label: "Actualidad y fuentes",
            values: [
              "Fuerte cuando la búsqueda está activa; útil en X / noticias",
              "Búsqueda web integrada; buena para contrastar dentro del hilo",
            ],
          },
          {
            label: "Ecosistema",
            values: [
              "grok.com, apps xAI y vínculo con X; sin GPTs ni marketplace",
              "GPTs, proyectos, voz, imágenes y el ecosistema OpenAI más amplio",
            ],
          },
          {
            label: "Código y plugins",
            values: [
              "Útil para snippets y explicaciones; no es su foco principal",
              "Muy bueno en código, análisis de datos y extensiones vía GPTs",
            ],
          },
          {
            label: "Plan de entrada",
            values: ["Gratis limitado + SuperGrok / planes xAI", "Gratis + Plus / Team"],
          },
          {
            label: "Riesgo principal",
            values: [
              "Confundirlo con Grok Bot o aceptar cifras recientes sin fuente primaria",
              "Aceptar el primer borrador sin variantes ni marcar lo incierto",
            ],
          },
          {
            label: "Cuándo abrir el otro",
            values: [
              "Cuando necesitas GPTs, proyectos o un flujo que se repite cada semana",
              "Cuando la pregunta es «¿qué está pasando ahora?» y quieres un segundo temperamento",
            ],
          },
        ],
        faq: [
          {
            q: "¿Grok sustituye a ChatGPT?",
            a: "Para una pregunta puntual de actualidad o un contraste de tono, a menudo sí. Para un flujo de trabajo con GPTs guardados, proyectos o integraciones, ChatGPT sigue siendo el comodín. No hace falta elegir uno solo: muchos usan ChatGPT como base y Grok para contrastar.",
          },
          {
            q: "¿Grok es lo mismo que Grok Bot?",
            a: "No. Grok es el chat en grok.com (y apps xAI). Grok Bot es un teammate con ordenador en Cursor: otra herramienta, otro plan y otro caso de uso. Esta comparativa habla solo del chat.",
          },
          {
            q: "¿Cuál es mejor para noticias y eventos recientes?",
            a: "Grok suele ganar cuando quieres una primera lectura rápida con tono directo y contexto de lo que circula en X. ChatGPT con búsqueda sirve si ya estás en un hilo de redacción y solo necesitas contrastar un dato sin cambiar de herramienta.",
          },
          {
            q: "¿Cuál conviene si empiezo desde cero?",
            a: "ChatGPT: más tutoriales, GPTs de la comunidad y un camino claro de gratis a Plus. Grok tiene sentido cuando ya dominas el briefing básico y quieres un segundo temperamento para actualidad, no como única herramienta.",
          },
        ],
      },
      en: {
        title: "Grok vs ChatGPT",
        excerpt:
          "Two generalist chats with different temperaments: one bets on a live pulse and direct tone; the other on ecosystem, GPTs and integrations.",
        verdict:
          "Pick Grok (grok.com) when you want a first read on something recent, a quick headline contrast or a drier tone without building a workflow. Pick ChatGPT when the work is repeatable (GPTs, projects), when you need the most connected generalist with plugins and integrations, or when the deliverable is drafting, code or brainstorming with variants. Many teams keep ChatGPT as the base and open Grok to challenge current events — not to replace the whole ecosystem. Do not confuse Grok with Grok Bot: the computer teammate is a different profile. First flows: grok-primer-flujo and chatgpt-primeros-pasos; for Projects in ChatGPT, chatgpt-projects-primer-flujo; for the teammate, grok-bot-primer-teammate.",
        rows: [
          {
            label: "Best for",
            values: [
              "Live pulse, recent headlines and quick contrast",
              "General tasks, repeatable flows and daily drafting work",
            ],
          },
          {
            label: "Tone and style",
            values: [
              "More direct and informal; less «corporate»",
              "Conversational and adaptable; easy to brief by audience",
            ],
          },
          {
            label: "Freshness and sources",
            values: [
              "Strong when search is on; useful for X / news context",
              "Integrated web search; good for cross-checking inside the thread",
            ],
          },
          {
            label: "Ecosystem",
            values: [
              "grok.com, xAI apps and X tie-in; no GPTs or marketplace",
              "GPTs, projects, voice, images and the broader OpenAI stack",
            ],
          },
          {
            label: "Code and plugins",
            values: [
              "Fine for snippets and explanations; not the main focus",
              "Very good at code, data analysis and extensions via GPTs",
            ],
          },
          {
            label: "Entry plan",
            values: ["Limited free + SuperGrok / xAI plans", "Free + Plus / Team"],
          },
          {
            label: "Main risk",
            values: [
              "Confusing it with Grok Bot or accepting recent figures without a primary source",
              "Accepting the first draft without variants or marking uncertainty",
            ],
          },
          {
            label: "When to open the other",
            values: [
              "When you need GPTs, projects or a flow you repeat every week",
              "When the question is «what is happening now?» and you want a second temperament",
            ],
          },
        ],
        faq: [
          {
            q: "Can Grok replace ChatGPT?",
            a: "For a pointed current-events question or a tone contrast, often yes. For a workflow with saved GPTs, projects or integrations, ChatGPT remains the generalist. You do not have to pick one: many use ChatGPT as the base and Grok to challenge.",
          },
          {
            q: "Is Grok the same as Grok Bot?",
            a: "No. Grok is the chat at grok.com (and xAI apps). Grok Bot is a computer teammate in Cursor: a different tool, plan and use case. This comparison covers only the chat.",
          },
          {
            q: "Which is better for news and recent events?",
            a: "Grok often wins when you want a quick first read with direct tone and context from what circulates on X. ChatGPT with search fits when you are already in a drafting thread and only need to cross-check a fact without switching tools.",
          },
          {
            q: "Which one if I am starting from scratch?",
            a: "ChatGPT: more tutorials, community GPTs and a clear path from free to Plus. Grok makes sense once you already know basic briefing and want a second temperament for current events — not as your only tool.",
          },
        ],
      },
    },
  },
  {
    slug: "claude-vs-chatgpt-escritura",
    toolSlugs: ["claude", "chatgpt"],
    updatedAt: "2026-09-26",
    copy: {
      es: {
        title: "Claude vs ChatGPT para escritura",
        excerpt:
          "Dos chats fuertes en redacción: uno prioriza documentos largos, estructura y edición cuidadosa; el otro velocidad de borrador, GPTs personalizados y voz. Solo escritura — no código.",
        verdict:
          "Elige Claude cuando el entregable es un ensayo, un informe largo o un doc que exige secciones claras, tono uniforme y varias pasadas de revisión: Projects, Artifacts y un briefing detallado encajan bien. Elige ChatGPT cuando necesitas el primer borrador rápido, muchas variantes de tono, un Custom GPT para un estilo que repites (emails, posts) o dictar por voz antes de pulir. El combo habitual: esbozo y brainstorming en ChatGPT, estructura y edición fina en Claude — o al revés si ya tienes el esquema y solo quieres acelerar párrafos.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Ensayos, informes largos, edición y tono consistente en piezas extensas",
              "Borradores rápidos, emails, blogs, variantes y flujos con GPTs guardados",
            ],
          },
          {
            label: "Calidad de prosa y edición",
            values: [
              "Muy cuidadosa en revisar, acortar y alinear con un brief largo",
              "Muy alta en primeras versiones; fácil pedir reescrituras y tonos distintos",
            ],
          },
          {
            label: "Documentos largos y estructura",
            values: [
              "Fuerte en outline, secciones y mantener el hilo en muchas páginas",
              "Bueno con proyectos e instrucciones; a veces hay que reforzar el esquema",
            ],
          },
          {
            label: "Flujos repetibles (Projects, Artifacts, GPTs)",
            values: [
              "Projects + Artifacts para docs vivos y versiones en el mismo hilo",
              "Custom GPTs y Projects para plantillas de estilo (newsletter, actas, tono de marca)",
            ],
          },
          {
            label: "Variantes y brainstorming",
            values: [
              "Sólido con instrucciones claras; menos orientado a diez titulares en un clic",
              "Muy ágil generando opciones, ángulos y primeras líneas sin brief pesado",
            ],
          },
          {
            label: "Ecosistema",
            values: [
              "claude.ai, apps Anthropic; foco en texto y documentos",
              "Voz, imágenes, búsqueda, plugins y marketplace de GPTs de la comunidad",
            ],
          },
          {
            label: "Plan de entrada",
            values: ["Gratis limitado + Pro / Team", "Gratis + Plus / Team"],
          },
          {
            label: "Riesgo principal",
            values: [
              "Aceptar un doc largo sin contrastar datos o citas que pediste incluir",
              "Publicar el primer borrador sin pasada de edición ni marcar lo incierto",
            ],
          },
          {
            label: "Cuándo abrir el otro",
            values: [
              "Cuando quieres diez asuntos de email, un Custom GPT o dictar el borrador",
              "Cuando el texto ya supera varias pantallas y necesitas estructura y pulido",
            ],
          },
        ],
        faq: [
          {
            q: "¿Claude sustituye a ChatGPT para redactar?",
            a: "Para documentos largos y edición fina, muchos equipos prefieren Claude. Para el día a día de borradores rápidos, GPTs y voz, ChatGPT sigue siendo el comodín. No hace falta elegir uno: es común redactar en uno y revisar en el otro.",
          },
          {
            q: "¿Cuál conviene para un documento largo o un ensayo?",
            a: "Claude suele ganar cuando el brief incluye secciones, tono y longitud, y vas a iterar varias veces en el mismo hilo o Project. ChatGPT también llega lejos con un buen esquema; si el esquema es débil, Claude suele ordenar mejor.",
          },
          {
            q: "¿Cuál para emails y borradores rápidos?",
            a: "ChatGPT: más rápido en variantes, Custom GPTs para tu estilo y dictado por voz. Claude sirve si el email es largo, delicado en tono o parte de un doc mayor que ya tienes en un Project.",
          },
          {
            q: "¿Hace falta pagar los dos?",
            a: "No. Puedes probar ambos en gratis con límites. Claude Pro y ChatGPT Plus entran cuando el volumen de escritura larga o de GPTs repetidos lo justifica; muchos pagan solo uno y abren el otro en gratis para contrastar.",
          },
          {
            q: "¿Y si ya leo la comparativa de tres (ChatGPT vs Claude vs Grok)?",
            a: "Esa página reparte el comodín general y el pulso de actualidad. Aquí solo comparamos escritura entre Claude y ChatGPT: estructura, edición y flujos de redacción, sin código ni noticias.",
          },
        ],
      },
      en: {
        title: "Claude vs ChatGPT for writing",
        excerpt:
          "Two strong writing chats: one favors long documents, structure and careful editing; the other draft speed, custom GPTs and voice. Writing only — not code.",
        verdict:
          "Pick Claude when the deliverable is an essay, a long report or a doc that needs clear sections, steady tone and several revision passes: Projects, Artifacts and a detailed brief fit well. Pick ChatGPT when you need a fast first draft, many tone variants, a Custom GPT for a style you repeat (emails, posts) or voice dictation before polish. The usual combo: outline and brainstorm in ChatGPT, structure and fine edit in Claude — or the reverse if you already have the skeleton and only want to speed up paragraphs.",
        rows: [
          {
            label: "Best for",
            values: [
              "Essays, long reports, editing and consistent tone across long pieces",
              "Quick drafts, emails, blogs, variants and flows with saved GPTs",
            ],
          },
          {
            label: "Prose quality and editing",
            values: [
              "Very careful at revising, tightening and matching a long brief",
              "Very strong on first versions; easy to ask for rewrites and different tones",
            ],
          },
          {
            label: "Long documents and structure",
            values: [
              "Strong on outlines, sections and holding the thread across many pages",
              "Good with projects and instructions; sometimes you need to reinforce the outline",
            ],
          },
          {
            label: "Repeatable flows (Projects, Artifacts, GPTs)",
            values: [
              "Projects + Artifacts for living docs and versions in the same thread",
              "Custom GPTs and Projects for style templates (newsletter, notes, brand voice)",
            ],
          },
          {
            label: "Variants and brainstorming",
            values: [
              "Solid with clear instructions; less geared to ten headlines in one click",
              "Very agile at options, angles and opening lines without a heavy brief",
            ],
          },
          {
            label: "Ecosystem",
            values: [
              "claude.ai, Anthropic apps; focus on text and documents",
              "Voice, images, search, plugins and the community GPT marketplace",
            ],
          },
          {
            label: "Entry plan",
            values: ["Limited free + Pro / Team", "Free + Plus / Team"],
          },
          {
            label: "Main risk",
            values: [
              "Accepting a long doc without cross-checking facts or citations you asked to include",
              "Publishing the first draft without an editing pass or marking uncertainty",
            ],
          },
          {
            label: "When to open the other",
            values: [
              "When you want ten email subjects, a Custom GPT or to dictate the draft",
              "When the text already spans several screens and you need structure and polish",
            ],
          },
        ],
        faq: [
          {
            q: "Can Claude replace ChatGPT for writing?",
            a: "For long documents and fine editing, many teams prefer Claude. For day-to-day quick drafts, GPTs and voice, ChatGPT remains the generalist. You do not have to pick one: drafting in one tool and revising in the other is common.",
          },
          {
            q: "Which one for a long document or essay?",
            a: "Claude often wins when the brief includes sections, tone and length, and you will iterate several times in the same thread or Project. ChatGPT also goes far with a solid outline; if the outline is weak, Claude usually structures better.",
          },
          {
            q: "Which one for emails and quick drafts?",
            a: "ChatGPT: faster variants, Custom GPTs for your style and voice dictation. Claude fits when the email is long, tone-sensitive or part of a larger doc you already keep in a Project.",
          },
          {
            q: "Do I need to pay for both?",
            a: "No. You can try both on free tiers with limits. Claude Pro and ChatGPT Plus matter when the volume of long writing or repeated GPTs justifies it; many pay for only one and open the other on free to contrast.",
          },
          {
            q: "How is this different from the three-way ChatGPT vs Claude vs Grok page?",
            a: "That page splits the generalist and the current-events angle. Here we only compare writing between Claude and ChatGPT: structure, editing and drafting flows — no code or news.",
          },
        ],
      },
    },
  },
  {
    slug: "notion-ai-vs-chatgpt",
    toolSlugs: ["notion-ai", "chatgpt"],
    updatedAt: "2026-09-11",
    copy: {
      es: {
        title: "Notion AI vs ChatGPT",
        excerpt:
          "Uno escribe donde ya vive el wiki; el otro es el comodín para borradores, GPTs e ideación fuera del workspace. Cuándo usar cada uno y el combo habitual.",
        verdict:
          "Elige Notion AI cuando el texto ya tiene página, dueño y contexto en el workspace: actas, FAQs internas, resúmenes de una base de datos o un primer borrador que el equipo verá en la misma wiki. Elige ChatGPT cuando el trabajo empieza en blanco, necesitas variantes de tono, GPTs guardados, código o brainstorming sin pegar nada en Notion todavía. El combo más común: esbozo en ChatGPT (o el brief en un hilo) y pulido en Notion AI cuando el doc ya vive en una página; a la inversa, si la reunión quedó en Notion, resume y estructura ahí y saca a ChatGPT solo lo que vaya fuera del wiki.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Escribir y resumir dentro de páginas, bases y wikis del equipo",
              "Borradores generales, GPTs, ideación y tareas fuera del workspace",
            ],
          },
          {
            label: "Contexto",
            values: [
              "Lee la página y el workspace; no hace falta copiar el brief",
              "Hilo nuevo o proyecto; pegas lo que haga falta o partes de cero",
            ],
          },
          {
            label: "Colaboración",
            values: [
              "El equipo ve el mismo doc con permisos de Notion",
              "Hilos privados o compartidos; el wiki no se actualiza solo",
            ],
          },
          {
            label: "Calidad de prosa",
            values: [
              "Suficiente para internos y estructura; no es el mejor redactor",
              "Muy alta; fácil pedir variantes, tonos y longitudes",
            ],
          },
          {
            label: "Flujos repetibles",
            values: [
              "Plantillas de página y acciones sobre el doc abierto",
              "GPTs, proyectos, voz e integraciones del ecosistema OpenAI",
            ],
          },
          {
            label: "Plan de entrada",
            values: ["Notion Free/Plus + add-on IA según plan", "Gratis + Plus / Team"],
          },
          {
            label: "Riesgo principal",
            values: [
              "Resumir un workspace desordenado como si fuera fuente de verdad",
              "Quedarte en el chat y no volcar el acuerdo a la wiki del equipo",
            ],
          },
          {
            label: "Cuándo abrir el otro",
            values: [
              "Cuando el entregable es un artículo largo, código o un GPT que repites cada semana",
              "Cuando la reunión ya está en Notion y quieres acta sin copiar-pegar",
            ],
          },
        ],
        faq: [
          {
            q: "¿Notion AI sustituye a ChatGPT?",
            a: "No del todo. Notion AI gana cuando el contexto ya está en una página o base de datos. ChatGPT sigue siendo mejor para empezar en blanco, probar tonos y usar GPTs. Muchos equipos usan los dos: borrador en ChatGPT, versión final en la wiki con Notion AI.",
          },
          {
            q: "¿Puedo pegar de ChatGPT a Notion?",
            a: "Sí, y es un flujo habitual. El límite es que el equipo no ve el hilo de ChatGPT: si el acuerdo importa, la página en Notion debe ser la fuente. Notion AI ayuda a adaptar el pegado al formato del workspace (encabezados, propiedades, checklist).",
          },
          {
            q: "¿Cuál conviene para actas de reunión?",
            a: "Si la reunión ya se apunta en Notion (notas crudas o transcripción), Notion AI resume y saca decisiones en el mismo sitio. Si solo tienes un audio o un Word suelto, ChatGPT puede dar el primer borrador; luego lo pegas o lo pasas a una página con dueño.",
          },
          {
            q: "¿Necesito pagar los dos?",
            a: "No es obligatorio. Puedes probar Notion con IA en el plan que toque y ChatGPT en gratis. Un equipo que vive en Notion suele pagar el workspace + IA; ChatGPT Plus entra cuando el volumen de borradores externos o GPTs lo justifica.",
          },
        ],
      },
      en: {
        title: "Notion AI vs ChatGPT",
        excerpt:
          "One writes where the wiki already lives; the other is the generalist for drafts, GPTs and ideation outside the workspace. When to use each and the usual combo.",
        verdict:
          "Pick Notion AI when the text already has a page, owner and context in the workspace: meeting notes, internal FAQs, database summaries or a first draft the team will see in the same wiki. Pick ChatGPT when the work starts blank, you need tone variants, saved GPTs, code or brainstorming without pasting into Notion yet. The most common combo: outline in ChatGPT (or the brief in a thread) and polish with Notion AI once the doc lives on a page; the reverse when the meeting already sits in Notion — summarize and structure there, and open ChatGPT only for what leaves the wiki.",
        rows: [
          {
            label: "Best for",
            values: [
              "Writing and summarizing inside team pages, databases and wikis",
              "General drafts, GPTs, ideation and tasks outside the workspace",
            ],
          },
          {
            label: "Context",
            values: [
              "Reads the page and workspace; no need to copy the brief over",
              "New thread or project; paste what you need or start from scratch",
            ],
          },
          {
            label: "Collaboration",
            values: [
              "The team sees the same doc with Notion permissions",
              "Private or shared threads; the wiki does not update on its own",
            ],
          },
          {
            label: "Prose quality",
            values: [
              "Enough for internal docs and structure; not the top writer",
              "Very high; easy to ask for variants, tones and lengths",
            ],
          },
          {
            label: "Repeatable flows",
            values: [
              "Page templates and actions on the open doc",
              "GPTs, projects, voice and the broader OpenAI stack",
            ],
          },
          {
            label: "Entry plan",
            values: ["Notion Free/Plus + AI add-on per plan", "Free + Plus / Team"],
          },
          {
            label: "Main risk",
            values: [
              "Summarizing a messy workspace as if it were source of truth",
              "Staying in chat and never moving the agreement into the team wiki",
            ],
          },
          {
            label: "When to open the other",
            values: [
              "When the deliverable is a long article, code or a GPT you reuse every week",
              "When the meeting is already in Notion and you want notes without copy-paste",
            ],
          },
        ],
        faq: [
          {
            q: "Can Notion AI replace ChatGPT?",
            a: "Not entirely. Notion AI wins when context already lives on a page or database. ChatGPT remains better for starting blank, trying tones and using GPTs. Many teams use both: draft in ChatGPT, final version in the wiki with Notion AI.",
          },
          {
            q: "Can I paste from ChatGPT into Notion?",
            a: "Yes, and it is a common flow. The limit is the team does not see the ChatGPT thread: if the agreement matters, the Notion page should be the source. Notion AI helps adapt the paste to workspace format (headings, properties, checklists).",
          },
          {
            q: "Which one for meeting notes?",
            a: "If the meeting is already captured in Notion (raw notes or transcript), Notion AI summarizes and pulls decisions in place. If you only have audio or a loose document, ChatGPT can produce the first draft; then paste it or move it to a page with an owner.",
          },
          {
            q: "Do I need to pay for both?",
            a: "Not required. You can try Notion with AI on your plan and ChatGPT on free. A team that lives in Notion often pays workspace + AI; ChatGPT Plus makes sense when external draft volume or GPTs justify it.",
          },
        ],
      },
    },
  },
  {
    slug: "mejores-herramientas-ia-codigo",
    toolSlugs: ["cursor", "chatgpt", "claude"],
    updatedAt: "2026-09-15",
    copy: {
      es: {
        title: "Mejores herramientas de IA para código (2026)",
        excerpt:
          "Cursor, ChatGPT y Claude cubren tres pasos distintos del flujo de programación. Cuál encaja según dónde empieza tu tarea.",
        verdict:
          "Para aplicar cambios en el repo con diffs revisables, refactors y tests con el proyecto indexado, Cursor. Para diseñar enfoques, desatascar con snippets y un comodín que aguanta casi cualquier lenguaje, ChatGPT. Para revisar código con calma, leer varios archivos de golpe y mantener un proyecto con instrucciones persistentes, Claude. La combinación habitual: arquitectura y revisión en Claude o ChatGPT, ejecutar y pulir en Cursor.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Implementar, refactorizar y escribir tests en el repo",
              "Diseñar, desatascar y pegar snippets rápidos",
              "Revisar diffs, leer contexto largo y diseñar con calma",
            ],
          },
          {
            label: "Contexto del código",
            values: [
              "El repo indexado y archivos abiertos",
              "Lo que pegas en el chat o subes al hilo",
              "Lo que pegas, subes o guardas en un Project",
            ],
          },
          {
            label: "Aplicar cambios",
            values: [
              "Diffs en el editor; tú apruebas o rechazas",
              "Copiar y pegar a mano (o pegar en Cursor)",
              "Copiar y pegar a mano (o pegar en Cursor)",
            ],
          },
          {
            label: "Revisión y tests",
            values: [
              "Agente propone cambios; tú validas en el diff",
              "Bueno señalando enfoques; el repo no se actualiza solo",
              "Excelente lectura crítica y riesgos en diffs pegados",
            ],
          },
          {
            label: "Proyectos largos",
            values: [
              "Reglas del repo, memories y agentes multiarchivo",
              "Proyectos y GPTs; contexto manual por hilo",
              "Claude Projects: voz, restricciones y docs de referencia",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Agentes demasiado ambiciosos en un solo prompt",
              "Código fluido desconectado del repo real",
              "Plan sólido que no aterriza sin copiar al IDE",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Suscripción de IDE (Pro / Team)",
              "Gratis + Plus / Team",
              "Gratis + Pro / Team",
            ],
          },
        ],
        faq: [
          {
            q: "¿Puedo programar solo con ChatGPT o Claude?",
            a: "Sí, si copias y pegas y el repo es pequeño. Cuando el cambio toca muchos archivos o quieres diffs revisables, Cursor ahorra errores de sincronización y tiempo de copiar.",
          },
          {
            q: "¿Cursor sustituye a ChatGPT y Claude?",
            a: "No del todo. Cursor gana en el repo. ChatGPT y Claude siguen siendo mejores para pensar el enfoque, explicar un error sin abrir el IDE o revisar un diff pegado con calma. Muchos equipos diseñan en chat y ejecutan en Cursor.",
          },
          {
            q: "¿ChatGPT o Claude para revisar código?",
            a: "Claude suele ganar en revisiones largas y señalar riesgos con tono cuidado. ChatGPT es muy bueno para explicar enfoques y proponer alternativas rápidas. Ninguno sustituye ver el diff en tu editor: Cursor cierra el ciclo.",
          },
          {
            q: "¿Cuál es más barato para empezar?",
            a: "ChatGPT y Claude tienen tier gratuito usable para preguntas puntuales. Cursor cobra por el IDE y el uso de agentes. La pregunta útil no es el precio sino si el entregable es un diff en el repo o un plan en el chat.",
          },
        ],
      },
      en: {
        title: "Best AI coding tools (2026)",
        excerpt:
          "Cursor, ChatGPT and Claude cover three different steps in the programming flow. Which one fits depends on where your task starts.",
        verdict:
          "For applying changes in the repo with reviewable diffs, refactors and tests with the project indexed, Cursor. For designing approaches, unblocking with snippets and a generalist that handles almost any language, ChatGPT. For calmly reviewing code, reading several files at once and keeping a project with persistent instructions, Claude. The usual combo: architecture and review in Claude or ChatGPT, execute and polish in Cursor.",
        rows: [
          {
            label: "Best for",
            values: [
              "Implement, refactor and write tests in the repo",
              "Design, unblock and paste quick snippets",
              "Review diffs, read long context and design with care",
            ],
          },
          {
            label: "Code context",
            values: [
              "The indexed repo and open files",
              "Whatever you paste into the chat or upload to the thread",
              "Whatever you paste, upload or store in a Project",
            ],
          },
          {
            label: "Applying changes",
            values: [
              "Diffs in the editor; you approve or reject",
              "Copy and paste by hand (or paste into Cursor)",
              "Copy and paste by hand (or paste into Cursor)",
            ],
          },
          {
            label: "Review and tests",
            values: [
              "Agent proposes changes; you validate in the diff",
              "Good at suggesting approaches; the repo does not update itself",
              "Excellent critical reading and risks on pasted diffs",
            ],
          },
          {
            label: "Long projects",
            values: [
              "Repo rules, memories and multi-file agents",
              "Projects and GPTs; manual context per thread",
              "Claude Projects: voice, constraints and reference docs",
            ],
          },
          {
            label: "Risk",
            values: [
              "Over-ambitious agents in a single prompt",
              "Fluent code disconnected from the real repo",
              "Solid plan that does not land without copying into the IDE",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "IDE subscription (Pro / Team)",
              "Free + Plus / Team",
              "Free + Pro / Team",
            ],
          },
        ],
        faq: [
          {
            q: "Can I code with only ChatGPT or Claude?",
            a: "Yes, if you copy and paste and the repo is small. When the change touches many files or you want reviewable diffs, Cursor saves sync mistakes and copy-paste time.",
          },
          {
            q: "Does Cursor replace ChatGPT and Claude?",
            a: "Not entirely. Cursor wins in the repo. ChatGPT and Claude remain better for thinking through the approach, explaining an error without opening the IDE or calmly reviewing a pasted diff. Many teams design in chat and execute in Cursor.",
          },
          {
            q: "ChatGPT or Claude for code review?",
            a: "Claude often wins on long reviews and flagging risks with a careful tone. ChatGPT is very good at explaining approaches and suggesting quick alternatives. Neither replaces seeing the diff in your editor: Cursor closes the loop.",
          },
          {
            q: "Which is cheapest to start?",
            a: "ChatGPT and Claude have a usable free tier for one-off questions. Cursor charges for the IDE and agent usage. The useful question is not price but whether the deliverable is a diff in the repo or a plan in the chat.",
          },
        ],
      },
    },
  },
  {
    slug: "elevenlabs-vs-suno",
    toolSlugs: ["elevenlabs", "suno"],
    updatedAt: "2026-09-19",
    copy: {
      es: {
        title: "ElevenLabs vs Suno",
        excerpt:
          "Voz hablada sobre un guion, o una canción con letra y producción. No compiten en la misma pista.",
        verdict:
          "ElevenLabs si el entregable es voz hablada: locución, doblaje o TTS sobre un guion ya cerrado. Suno si el entregable es música: tema de fondo, jingle o maqueta con letra y producción. No son sustitutos — muchos clips usan Runway para el vídeo, ElevenLabs para la voz y Suno para el fondo.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Voiceover, narración y doblaje de un guion",
              "Canciones, jingles y temas de fondo con letra",
            ],
          },
          {
            label: "Unidad de trabajo",
            values: [
              "Un guion de 30–90 s que se lee en voz alta",
              "Un prompt musical (género + tempo + tema)",
            ],
          },
          {
            label: "Entrada típica",
            values: [
              "Texto con puntuación y pausas pensadas",
              "Descripción de estilo; la letra la genera el modelo",
            ],
          },
          {
            label: "Calidad que importa",
            values: [
              "Entonación, claridad y acento en frases habladas",
              "Producción, hook y coherencia de la letra cantada",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Créditos en iteraciones del mismo guion mal escrito",
              "Letra genérica o incoherente; regenerar sin cambiar el prompt",
            ],
          },
          {
            label: "Cuándo cambiar",
            values: [
              "Cuando necesitas música, no locución — pasa a Suno",
              "Cuando solo quieres leer un guion — vuelve a ElevenLabs",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Gratis con créditos + Starter / Creator / Pro",
              "Gratis (~10 canciones/día) + Pro / Premier",
            ],
          },
          {
            label: "No lo uses para",
            values: [
              "Componer una canción con letra y banda",
              "Locución o TTS de un párrafo explicativo",
            ],
          },
        ],
        faq: [
          {
            q: "¿Suno sustituye a ElevenLabs?",
            a: "No. Suno genera canciones con música, letra y voz cantada. ElevenLabs convierte texto en voz hablada. Si el clip necesita un narrador, usa ElevenLabs; si necesita un tema de fondo, usa Suno.",
          },
          {
            q: "¿Puedo usar los dos en el mismo clip?",
            a: "Sí, y es lo habitual: Runway para el vídeo, ElevenLabs para la voz en off y Suno para la banda sonora. Sincroniza y mezcla en un editor de vídeo; ninguna de las dos herramientas hace montaje.",
          },
          {
            q: "¿Cuál permite uso comercial?",
            a: "Las dos en planes de pago, con reglas distintas. ElevenLabs detalla derechos por voz y plan; Suno exige Pro o Premier para publicar con fines comerciales. Lee los términos antes de monetizar.",
          },
          {
            q: "¿Escribo el guion en ChatGPT y luego elijo herramienta?",
            a: "Sí. Cierra el guion hablado en ChatGPT o Claude y pásalo a ElevenLabs. Para Suno, el prompt es musical (género, tempo, tema), no un guion de locución pegado tal cual.",
          },
        ],
      },
      en: {
        title: "ElevenLabs vs Suno",
        excerpt:
          "Spoken voice from a script, or a song with lyrics and production. They do not compete on the same track.",
        verdict:
          "ElevenLabs when the deliverable is spoken voice: voiceover, dubbing or TTS from a locked script. Suno when the deliverable is music: background track, jingle or mockup with lyrics and production. They are not substitutes — many clips use Runway for video, ElevenLabs for voice and Suno for the bed.",
        rows: [
          {
            label: "Best for",
            values: [
              "Voiceover, narration and dubbing from a script",
              "Songs, jingles and background tracks with lyrics",
            ],
          },
          {
            label: "Unit of work",
            values: [
              "A 30–90 s script read aloud",
              "A music prompt (genre + tempo + theme)",
            ],
          },
          {
            label: "Typical input",
            values: [
              "Text with punctuation and pauses thought through",
              "Style description; the model generates the lyrics",
            ],
          },
          {
            label: "Quality that matters",
            values: [
              "Intonation, clarity and accent on spoken lines",
              "Production, hook and coherence of sung lyrics",
            ],
          },
          {
            label: "Risk",
            values: [
              "Credits on iterations of the same poorly written script",
              "Generic or incoherent lyrics; regenerating without changing the prompt",
            ],
          },
          {
            label: "When to switch",
            values: [
              "When you need music, not voiceover — move to Suno",
              "When you only want to read a script aloud — go back to ElevenLabs",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Free with credits + Starter / Creator / Pro",
              "Free (~10 songs/day) + Pro / Premier",
            ],
          },
          {
            label: "Don't use for",
            values: [
              "Composing a song with lyrics and a band",
              "Voiceover or TTS of an explanatory paragraph",
            ],
          },
        ],
        faq: [
          {
            q: "Does Suno replace ElevenLabs?",
            a: "No. Suno generates songs with music, lyrics and sung vocals. ElevenLabs turns text into spoken voice. If the clip needs a narrator, use ElevenLabs; if it needs a background track, use Suno.",
          },
          {
            q: "Can I use both in the same clip?",
            a: "Yes, and it is common: Runway for video, ElevenLabs for voiceover and Suno for the soundtrack. Sync and mix in a video editor; neither tool handles editing.",
          },
          {
            q: "Which one allows commercial use?",
            a: "Both on paid plans, with different rules. ElevenLabs spells out rights per voice and plan; Suno requires Pro or Premier to publish commercially. Read the terms before monetizing.",
          },
          {
            q: "Do I write the script in ChatGPT and then pick a tool?",
            a: "Yes. Lock the spoken script in ChatGPT or Claude and pass it to ElevenLabs. For Suno, the prompt is musical (genre, tempo, theme), not a voiceover script pasted as-is.",
          },
        ],
      },
    },
  },
  {
    slug: "mejores-herramientas-ia-video",
    toolSlugs: ["runway", "midjourney", "elevenlabs"],
    updatedAt: "2026-09-29",
    copy: {
      es: {
        title: "Mejores herramientas de IA para vídeo (2026)",
        excerpt:
          "Runway, Midjourney y ElevenLabs cubren tres roles distintos en un clip: motion, stills de storyboard y voz hablada. Cuál encaja según qué falta en tu pipeline.",
        verdict:
          "Para el clip en movimiento — Gen video, cámara y secuencias cortas — Runway. Para stills, storyboard, keyframes y referencias de estilo que alimentan el vídeo (no sustituye motion completo), Midjourney. Para locución, narración y doblaje sobre un guion cerrado, ElevenLabs. La combinación habitual: frames y look en Midjourney, animación en Runway, voz en off en ElevenLabs; el montaje y la mezcla siguen en un editor de vídeo. Empieza por midjourney-vs-runway si dudas del reparto still/clip, y por runway-primer-clip para el primer motion.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Clips generados, motion y secuencias de 4–10 s",
              "Stills, storyboard, keyframes y --sref de estilo",
              "Voiceover, narración y doblaje de un guion",
            ],
          },
          {
            label: "Unidad de trabajo",
            values: [
              "Un shot o un clip con prompt de cámara y acción",
              "Un frame o una serie de frames de referencia",
              "Un guion de 30–120 s leído en voz alta",
            ],
          },
          {
            label: "Dónde trabajas",
            values: [
              "Runway en navegador: timeline y proyectos de vídeo",
              "Discord o web de Midjourney; export PNG",
              "ElevenLabs en navegador o API; biblioteca de voces",
            ],
          },
          {
            label: "Entrada típica",
            values: [
              "Texto + imagen de referencia o keyframe importado",
              "Prompt de imagen; variaciones en grid",
              "Texto con puntuación, pausas y voz elegida",
            ],
          },
          {
            label: "Calidad y control",
            values: [
              "Motion coherente; limitado por duración y modelo",
              "Look y composición muy altos en still; sin timeline",
              "Entonación y claridad en frases habladas",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Créditos de vídeo en iteraciones de un mismo plano",
              "Confundir un still bonito con un clip terminado",
              "Créditos en regenerar el mismo guion mal escrito",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Gratis limitado + Standard / Pro / Unlimited",
              "Plan básico + suscripción según generaciones",
              "Gratis con créditos + Starter / Creator / Pro",
            ],
          },
        ],
        faq: [
          {
            q: "¿Midjourney sustituye a Runway para vídeo?",
            a: "No. Midjourney entrega imágenes fijas y referencias de estilo; Runway genera motion y clips. Muchos flujos empiezan en Midjourney para el keyframe y pasan a Runway para animar. Si el entregable es solo motion, Runway es el motor; Midjourney entra antes o al lado, no en lugar de él.",
          },
          {
            q: "¿Puedo usar solo Runway sin Midjourney ni ElevenLabs?",
            a: "Sí, si el clip no necesita storyboard previo ni voz hablada. Runway puede partir de un prompt de texto o de una imagen subida. Añade Midjourney cuando necesitas explorar look en grid; añade ElevenLabs cuando el vídeo lleva narración o doblaje.",
          },
          {
            q: "¿ElevenLabs hace la banda sonora del vídeo?",
            a: "No es su fuerte: ElevenLabs convierte texto en voz hablada. Para música de fondo o jingles suele ir otra herramienta del catálogo; aquí encaja la locución. Cierra el guion hablado antes de generar y sincroniza en tu editor.",
          },
          {
            q: "¿En qué orden encadenar las tres?",
            a: "Lo habitual: define estilo y frames en Midjourney, importa el keyframe a Runway y genera el motion, exporta el clip mudo, genera la voz en ElevenLabs y monta audio + vídeo en Premiere, DaVinci o similar. Ninguna de las tres sustituye el montaje final.",
          },
        ],
      },
      en: {
        title: "Best AI video tools (2026)",
        excerpt:
          "Runway, Midjourney and ElevenLabs cover three different roles in a clip: motion, storyboard stills and spoken voice. Which one fits depends on what is missing in your pipeline.",
        verdict:
          "For moving footage — Gen video, camera and short sequences — Runway. For stills, storyboards, keyframes and style references that feed the video (not a full motion substitute), Midjourney. For voiceover, narration and dubbing from a locked script, ElevenLabs. The usual combo: look and frames in Midjourney, animation in Runway, voiceover in ElevenLabs; editing and mix still happen in a video editor. Start with midjourney-vs-runway if you are unsure about still versus clip, and runway-primer-clip for your first motion take.",
        rows: [
          {
            label: "Best for",
            values: [
              "Generated clips, motion and 4–10 s sequences",
              "Stills, storyboards, keyframes and --sref style",
              "Voiceover, narration and dubbing from a script",
            ],
          },
          {
            label: "Unit of work",
            values: [
              "One shot or clip with camera and action prompt",
              "One frame or a series of reference frames",
              "A 30–120 s script read aloud",
            ],
          },
          {
            label: "Where you work",
            values: [
              "Runway in the browser: timeline and video projects",
              "Midjourney on Discord or web; PNG export",
              "ElevenLabs in the browser or API; voice library",
            ],
          },
          {
            label: "Typical input",
            values: [
              "Text + reference image or imported keyframe",
              "Image prompt; variations in a grid",
              "Text with punctuation, pauses and chosen voice",
            ],
          },
          {
            label: "Quality and control",
            values: [
              "Coherent motion; limited by duration and model",
              "Very high look and composition on stills; no timeline",
              "Intonation and clarity on spoken lines",
            ],
          },
          {
            label: "Risk",
            values: [
              "Video credits on iterations of the same shot",
              "Confusing a pretty still with a finished clip",
              "Credits regenerating the same poorly written script",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Limited free + Standard / Pro / Unlimited",
              "Basic plan + subscription by generation volume",
              "Free with credits + Starter / Creator / Pro",
            ],
          },
        ],
        faq: [
          {
            q: "Does Midjourney replace Runway for video?",
            a: "No. Midjourney delivers fixed images and style references; Runway generates motion and clips. Many workflows start in Midjourney for the keyframe and move to Runway to animate. If the deliverable is motion only, Runway is the engine; Midjourney sits before or beside it, not instead of it.",
          },
          {
            q: "Can I use only Runway without Midjourney or ElevenLabs?",
            a: "Yes, if the clip does not need a prior storyboard or spoken voice. Runway can start from a text prompt or an uploaded image. Add Midjourney when you need to explore look in a grid; add ElevenLabs when the video needs narration or dubbing.",
          },
          {
            q: "Does ElevenLabs score the video soundtrack?",
            a: "That is not its strength: ElevenLabs turns text into spoken voice. Background music or jingles usually belong to another catalog tool; here it fits voiceover. Lock the spoken script before generating and sync in your editor.",
          },
          {
            q: "In what order should I chain the three?",
            a: "The usual path: define style and frames in Midjourney, import the keyframe into Runway and generate motion, export the silent clip, generate voice in ElevenLabs and assemble audio + video in Premiere, DaVinci or similar. None of the three replaces final editing.",
          },
        ],
      },
    },
  },
  {
    slug: "gemini-vs-chatgpt-diario",
    toolSlugs: ["gemini", "chatgpt"],
    updatedAt: "2026-10-03",
    copy: {
      es: {
        title: "Gemini vs ChatGPT para trabajo diario",
        excerpt:
          "Dos generalistas para el escritorio: uno encaja con Google, adjuntos y Workspace; el otro con GPTs, Projects y el ecosistema más amplio. Email, docs, investigación ligera y planificación — sin humo.",
        verdict:
          "Elige Gemini si tu día a día pasa por Gmail, Drive, Docs o Calendar y quieres adjuntar capturas, PDFs o contexto de Google sin montar un proyecto aparte: borradores de email, resúmenes de reunión, tablas de la semana y Gems para repetir un estilo encajan bien. Elige ChatGPT si tu flujo vive en briefings reutilizables, Custom GPTs, Projects con varios hilos o necesitas el comodín con búsqueda, voz e imágenes en un solo lugar aunque no uses Google. Para investigación ligera con fuentes abiertas, cualquiera sirve si abres los enlaces; para corpus cerrado con citas obligatorias, ninguno sustituye a NotebookLM. Combo habitual: esbozo y variantes en ChatGPT, pegado y pulido en Gemini cuando el entregable termina en Docs — o Gemini como chat único si ya pagas Workspace con Gemini.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Email, Docs, Drive, capturas y planes con contexto Google",
              "Borradores rápidos, GPTs, Projects y comodín fuera de Google",
            ],
          },
          {
            label: "Contexto del día a día",
            values: [
              "Adjuntos multimodales y extensiones Workspace en planes que las incluyen",
              "Proyectos e hilos largos; pegas lo que haga falta o partes de cero",
            ],
          },
          {
            label: "Flujos repetibles",
            values: [
              "Gems e instrucciones guardadas; menos marketplace que GPTs",
              "Custom GPTs, Projects y plantillas de la comunidad muy maduras",
            ],
          },
          {
            label: "Investigación ligera",
            values: [
              "Resumen y síntesis con búsqueda según plan; contrasta fechas y fuentes",
              "Búsqueda web integrada; útil para orientarte, no para citar sin abrir",
            ],
          },
          {
            label: "Planificación y docs cortos",
            values: [
              "Tablas, checklists y actas cuando pides formato explícito",
              "Muy ágil en variantes de tono y primeras versiones de texto",
            ],
          },
          {
            label: "Multimodal",
            values: [
              "Fuerte en imagen y PDF en el mismo chat del trabajo",
              "Imágenes, voz y análisis de archivos según plan y modelo",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Gratis con límites + Google AI Pro / Workspace con Gemini",
              "Gratis + Plus / Team",
            ],
          },
          {
            label: "Riesgo principal",
            values: [
              "Asumir que Workspace «ya sabe» un doc que no adjuntaste o no compartiste",
              "Publicar el primer borrador sin marcar cifras o datos inciertos",
            ],
          },
        ],
        faq: [
          {
            q: "¿Cuál uso solo para emails y mensajes cortos?",
            a: "Los dos sirven. ChatGPT gana si ya tienes un Custom GPT con tu tono. Gemini gana si redactas desde Gmail o adjuntas un hilo capturado y quieres asunto + cuerpo en un formato fijo.",
          },
          {
            q: "¿Y para planificar la semana o una reunión?",
            a: "Pide siempre salida en tabla o checklist. Gemini encaja si el calendario y los docs están en Google; ChatGPT si prefieres iterar muchas versiones y guardar el briefing en un Project.",
          },
          {
            q: "¿Sustituye uno al otro por completo?",
            a: "No hace falta. Muchos equipos eligen uno como principal por ecosistema (Google vs OpenAI) y abren el otro en gratis para contrastar un párrafo delicado o un borrador rápido.",
          },
          {
            q: "¿Cuál para investigación con fuentes?",
            a: "Para noticias o temas abiertos, usa cualquiera y abre las fuentes. Si el entregable son citas solo de PDFs que tú subiste, abre NotebookLM en lugar de forzar Gemini o ChatGPT.",
          },
        ],
      },
      en: {
        title: "Gemini vs ChatGPT for daily work",
        excerpt:
          "Two generalists for the desk: one fits Google, attachments and Workspace; the other fits GPTs, Projects and the wider ecosystem. Email, docs, light research and planning — no hype.",
        verdict:
          "Pick Gemini if your day runs through Gmail, Drive, Docs or Calendar and you want screenshots, PDFs or Google context without a separate project setup: email drafts, meeting summaries, weekly tables and Gems for a repeatable style fit well. Pick ChatGPT if your flow lives in reusable briefs, Custom GPTs, multi-thread Projects or you want the generalist with search, voice and images in one place even outside Google. For light open-web research, either works if you open the links; for a closed corpus with mandatory citations, neither replaces NotebookLM. A common combo: outline and variants in ChatGPT, paste and polish in Gemini when the deliverable lands in Docs — or Gemini alone if you already pay for Workspace with Gemini.",
        rows: [
          {
            label: "Best for",
            values: [
              "Email, Docs, Drive, screenshots and plans with Google context",
              "Quick drafts, GPTs, Projects and a generalist outside Google",
            ],
          },
          {
            label: "Daily context",
            values: [
              "Multimodal attachments and Workspace extensions on plans that include them",
              "Projects and long threads; paste what you need or start blank",
            ],
          },
          {
            label: "Repeatable flows",
            values: [
              "Gems and saved instructions; smaller marketplace than GPTs",
              "Custom GPTs, Projects and community templates that are very mature",
            ],
          },
          {
            label: "Light research",
            values: [
              "Summary and synthesis with search per plan; cross-check dates and sources",
              "Built-in web search; good for orientation, not for citing without opening",
            ],
          },
          {
            label: "Planning and short docs",
            values: [
              "Tables, checklists and notes when you ask for explicit format",
              "Very agile at tone variants and first versions of text",
            ],
          },
          {
            label: "Multimodal",
            values: [
              "Strong on image and PDF in the same work chat",
              "Images, voice and file analysis per plan and model",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Free with limits + Google AI Pro / Workspace with Gemini",
              "Free + Plus / Team",
            ],
          },
          {
            label: "Main risk",
            values: [
              "Assuming Workspace «already knows» a doc you did not attach or share",
              "Shipping the first draft without flagging uncertain figures or facts",
            ],
          },
        ],
        faq: [
          {
            q: "Which one only for email and short messages?",
            a: "Both work. ChatGPT wins if you already have a Custom GPT with your tone. Gemini wins if you draft from Gmail or attach a captured thread and want subject + body in a fixed format.",
          },
          {
            q: "What about planning the week or a meeting?",
            a: "Always ask for table or checklist output. Gemini fits when calendar and docs live in Google; ChatGPT if you prefer many variants and saving the brief in a Project.",
          },
          {
            q: "Does one fully replace the other?",
            a: "You do not have to choose. Many teams pick one primary tool by ecosystem (Google vs OpenAI) and open the other on free to contrast a delicate paragraph or a fast draft.",
          },
          {
            q: "Which one for source-based research?",
            a: "For news or open topics, use either and open the sources. If the deliverable is citations only from PDFs you uploaded, use NotebookLM instead of forcing Gemini or ChatGPT.",
          },
        ],
      },
    },
  },
  {
    slug: "ideogram-vs-midjourney-tipografia",
    toolSlugs: ["ideogram", "midjourney"],
    updatedAt: "2026-10-06",
    copy: {
      es: {
        title: "Ideogram vs Midjourney para tipografía",
        excerpt:
          "Dos motores de imagen: uno prioriza que el titular se lea en el póster; el otro, dirigir luz, cámara y estilo cuando el texto va en capas aparte.",
        verdict:
          "Elige Ideogram cuando el copy vive dentro del JPG — titular de campaña, claim de packaging, nombre en un logo exploratorio o cartelería donde una letra mal puesta invalida el mock. Usa Layerize Text y prompts con comillas; si necesitas layout repetible, mira el JSON de Ideogram 4.x en la documentación del vendor. Elige Midjourney cuando el entregable es moodboard, concept art o still cinematográfico sin texto crítico en imagen, o cuando ya trabajas con --sref y variaciones de look: ahí el control de plano sigue siendo más maduro. Combo habitual: explorar lockup y copy en Ideogram; si el fondo debe ser más «película» y el texto pasa a Figma, genera el still en Midjourney y monta el tipo en diseño. Para reparto general de motores de imagen, mejor-ia-imagenes; para salir de Midjourney, alternativas-midjourney y midjourney-sref-estilo.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Pósters, packaging y logos con texto en el frame",
              "Moodboards, concept art y stills sin copy crítico",
            ],
          },
          {
            label: "Legibilidad del texto generado",
            values: [
              "Fuerte: el producto se vende por text rendering (guías ideogram.ai)",
              "Débil: letras, logos y UI en imagen suelen fallar o distorsionarse",
            ],
          },
          {
            label: "Logos y carteles",
            values: [
              "Categorías Poster / Logo; copy entre comillas + Layerize Text",
              "Mejor como ilustración de fondo; el nombre suele ir en post",
            ],
          },
          {
            label: "Control de estilo visual",
            values: [
              "JSON con bbox y paleta en 4.x; menos cultura --sref",
              "Muy alto con --ar, stylize, --sref y grids de variación",
            ],
          },
          {
            label: "Edición tras generar",
            values: [
              "Layerize Text, inpaint y remix en canvas (beta en capas de texto)",
              "Inpaint regional, remix y variaciones; texto no es editable como capa",
            ],
          },
          {
            label: "Flujo de trabajo",
            values: [
              "Prompt con palabras exactas → revisar ortografía → capas de texto",
              "Prompt de plano → grid → variar luz o cámara → export still",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Gratis con límites + planes de pago según ideogram.ai",
              "De pago (tiers por GPU; sin plan gratuito útil a largo plazo)",
            ],
          },
          {
            label: "Riesgo principal",
            values: [
              "Confiar en Layerize con tipografía muy curva o decorativa",
              "Publicar un cartel con titular generado sin leer letra a letra",
            ],
          },
        ],
        faq: [
          {
            q: "¿Cuál uso para un post de Instagram con titular grande?",
            a: "Ideogram. Escribe el titular entre comillas, pide formato vertical y descarta variantes con errores antes de retocar estilo. Midjourney solo si el texto lo añades tú en el editor.",
          },
          {
            q: "¿Puedo combinar los dos?",
            a: "Sí. Fondo o escena en Midjourney (sin texto en imagen) y lockup en Ideogram, o al revés: cartel legible en Ideogram y variaciones de color en diseño. No mezcles dos titulares distintos en el mismo entregable sin revisión.",
          },
          {
            q: "¿Cuál para un logo de cliente?",
            a: "Ninguno sustituye entrega final vectorial. Ideogram sirve para explorar nombre + forma; Midjourney para icono ilustrado sin tipografía integrada. Legal y manual de marca siguen siendo humanos.",
          },
          {
            q: "¿Y para un moodboard de campaña sin copy?",
            a: "Midjourney. Grids, stylize y --sref encajan mejor cuando no hay palabras en el frame. Si algún frame lleva claim obligatorio, genera ese frame en Ideogram.",
          },
          {
            q: "¿Dónde aprendo el flujo de cada uno?",
            a: "Ficha ideogram y tutorial alternativas-midjourney; para estilo visual en Midjourney, midjourney-sref-estilo.",
          },
        ],
      },
      en: {
        title: "Ideogram vs Midjourney for typography",
        excerpt:
          "Two image engines: one optimizes for headlines that read on the poster; the other, for steering light, camera and look when type lives in separate layers.",
        verdict:
          "Pick Ideogram when copy lives inside the JPG — campaign headline, packaging claim, name on an exploratory logo or signage where one wrong letter kills the mock. Use Layerize Text and quoted copy in the prompt; for repeatable layout, see Ideogram 4.x JSON in the vendor docs. Pick Midjourney when the deliverable is a moodboard, concept art or cinematic still with no critical in-image type, or when you already work with --sref and look variations: shot control stays more mature there. A common combo: explore lockup and copy in Ideogram; if the background must feel more «cinematic» and type moves to Figma, generate the still in Midjourney and set type in design. For a broader image-engine split, see mejor-ia-imagenes; to move off Midjourney, alternativas-midjourney and midjourney-sref-estilo.",
        rows: [
          {
            label: "Best for",
            values: [
              "Posters, packaging and logos with type in frame",
              "Moodboards, concept art and stills without critical copy",
            ],
          },
          {
            label: "Generated text legibility",
            values: [
              "Strong: the product leads on text rendering (ideogram.ai guides)",
              "Weak: letters, logos and UI in image often fail or warp",
            ],
          },
          {
            label: "Logos and posters",
            values: [
              "Poster / Logo categories; quoted copy + Layerize Text",
              "Better as background art; names usually land in post",
            ],
          },
          {
            label: "Visual style control",
            values: [
              "JSON with bbox and palette on 4.x; less --sref culture",
              "Very high with --ar, stylize, --sref and variation grids",
            ],
          },
          {
            label: "Post-generation editing",
            values: [
              "Layerize Text, inpaint and remix on canvas (text layers in beta)",
              "Regional inpaint, remix and variations; type is not a layer",
            ],
          },
          {
            label: "Workflow",
            values: [
              "Exact words in prompt → spell-check → text layers",
              "Shot prompt → grid → vary light or camera → export still",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Free with limits + paid tiers per ideogram.ai",
              "Paid (GPU tiers; no useful long-term free plan)",
            ],
          },
          {
            label: "Main risk",
            values: [
              "Trusting Layerize on heavy curve or decorative type",
              "Shipping a poster headline without reading every letter",
            ],
          },
        ],
        faq: [
          {
            q: "Which one for an Instagram post with a big headline?",
            a: "Ideogram. Put the headline in quotes, ask for vertical format and discard variants with typos before polishing look. Midjourney only if you add type yourself in the editor.",
          },
          {
            q: "Can I combine both?",
            a: "Yes. Background or scene in Midjourney (no in-image type) and lockup in Ideogram, or the reverse: readable poster in Ideogram and color variants in design. Do not mix two different headlines in one deliverable without review.",
          },
          {
            q: "Which for a client logo?",
            a: "Neither replaces final vector delivery. Ideogram helps explore name + shape; Midjourney for illustrated marks without integrated typography. Legal and brand guidelines stay human.",
          },
          {
            q: "What about a campaign moodboard with no copy?",
            a: "Midjourney. Grids, stylize and --sref fit better when there are no words in frame. If one frame needs a mandatory claim, generate that frame in Ideogram.",
          },
          {
            q: "Where do I learn each workflow?",
            a: "Ideogram tool page and alternativas-midjourney tutorial; for Midjourney look control, midjourney-sref-estilo.",
          },
        ],
      },
    },
  },
  {
    slug: "v0-vs-lovable-ui",
    toolSlugs: ["v0", "lovable"],
    updatedAt: "2026-10-09",
    copy: {
      es: {
        title: "v0 vs Lovable para UI",
        excerpt:
          "Dos generadores desde el chat: uno optimiza componentes React/Next para Vercel; el otro, una app con Supabase, auth y Git desde el primer prompt.",
        verdict:
          "Elige v0 cuando el entregable es UI en React + Tailwind/shadcn que va a vivir en un repo Next en Vercel — landings, dashboards, formularios y bloques que copias o despliegas sin montar backend desde cero. Elige Lovable cuando quieres un MVP full-stack publicable: login, tablas en Supabase, iteración en preview y sync a GitHub para que un dev siga en Cursor. Combo habitual: prototipo de producto con datos en Lovable; pantallas de marketing o admin refinadas en v0 y mergeadas al mismo repo tras el sync. Para el mapa más amplio de herramientas de código, mejores-herramientas-ia-codigo; para PRs reales en un repo existente, cursor-cloud-agent-primer-pr.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "UI React/Next, shadcn y deploy en Vercel",
              "App con auth, Supabase y publicación desde chat",
            ],
          },
          {
            label: "Stack principal",
            values: [
              "React, Next.js, Tailwind, shadcn (v0.app)",
              "React, Tailwind, Supabase, hosting del builder",
            ],
          },
          {
            label: "Backend y datos",
            values: [
              "Tú conectas API/DB en tu repo; v0 no empaqueta Supabase",
              "Supabase integrado en el flujo (auth, tablas según UI)",
            ],
          },
          {
            label: "Git y handoff",
            values: [
              "Copiar código o proyecto Vercel; ideal si ya tienes repo",
              "Sync GitHub destacado; clonar y abrir en Cursor después",
            ],
          },
          {
            label: "Iteración",
            values: [
              "Chat sobre componentes y páginas con preview web",
              "Chat sobre pantallas + lógica + datos en la misma sesión",
            ],
          },
          {
            label: "Curva si no eres dev",
            values: [
              "Media: necesitas pegar código o entender deploy Vercel",
              "Más baja para «tengo una app con login» sin terminal al inicio",
            ],
          },
          {
            label: "Riesgo principal",
            values: [
              "UI bonita con estado o fetch sin revisar en producción",
              "RLS, secretos y deuda al salir solo del builder",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Gratis con créditos + planes en v0.app",
              "Gratis con límites + planes en lovable.dev",
            ],
          },
        ],
        faq: [
          {
            q: "¿Solo necesito una landing para campaña?",
            a: "v0. Describe secciones, pide modo claro/oscuro y copia el código a tu Next en Vercel. Lovable añade backend que no necesitas.",
          },
          {
            q: "¿Quiero CRUD y login para una demo con inversores?",
            a: "Lovable suele ser más rápido para algo clickeable con usuarios reales en Supabase. Revisa permisos antes de datos sensibles.",
          },
          {
            q: "¿Puedo usar los dos en el mismo proyecto?",
            a: "Sí: MVP en Lovable con sync a GitHub; pantallas nuevas o marketing en v0 y merge manual o con Cursor en una rama.",
          },
          {
            q: "¿Cuál sustituye a Cursor?",
            a: "Ninguno. Ambos generan; Cursor revisa diffs en un repo maduro. Flujo: generar aquí, endurecer en Cursor (cursor-repo-existente).",
          },
          {
            q: "¿Dónde encajan en el catálogo de código?",
            a: "En la comparativa mejores-herramientas-ia-codigo junto a Cursor y Claude; v0 y Lovable son capa «desde prompt», no IDE.",
          },
        ],
      },
      en: {
        title: "v0 vs Lovable for UI",
        excerpt:
          "Two chat-first generators: one optimizes React/Next components for Vercel; the other, an app with Supabase, auth and Git from the first prompt.",
        verdict:
          "Pick v0 when the deliverable is React + Tailwind/shadcn UI that will live in a Next repo on Vercel — landings, dashboards, forms and blocks you copy or deploy without standing up a backend from scratch. Pick Lovable when you want a shippable full-stack MVP: login, Supabase tables, preview iteration and GitHub sync so a developer continues in Cursor. A common combo: product prototype with data in Lovable; marketing or admin screens refined in v0 and merged into the same repo after sync. For the broader code-tool map, see mejores-herramientas-ia-codigo; for real PRs on an existing repo, cursor-cloud-agent-primer-pr.",
        rows: [
          {
            label: "Best for",
            values: [
              "React/Next UI, shadcn and deploy on Vercel",
              "App with auth, Supabase and publish-from-chat",
            ],
          },
          {
            label: "Core stack",
            values: [
              "React, Next.js, Tailwind, shadcn (v0.app)",
              "React, Tailwind, Supabase, builder hosting",
            ],
          },
          {
            label: "Backend and data",
            values: [
              "You wire API/DB in your repo; v0 does not bundle Supabase",
              "Supabase integrated in the flow (auth, tables per UI)",
            ],
          },
          {
            label: "Git and handoff",
            values: [
              "Copy code or Vercel project; ideal if you already have a repo",
              "GitHub sync highlighted; clone and open in Cursor next",
            ],
          },
          {
            label: "Iteration",
            values: [
              "Chat on components and pages with web preview",
              "Chat on screens + logic + data in one session",
            ],
          },
          {
            label: "Curve if you are not a developer",
            values: [
              "Medium: you paste code or understand Vercel deploy",
              "Lower for «I have an app with login» without a terminal at first",
            ],
          },
          {
            label: "Main risk",
            values: [
              "Pretty UI with state or fetch unreviewed in production",
              "RLS, secrets and debt if you never leave the builder",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Free with credits + paid tiers on v0.app",
              "Free with limits + paid tiers on lovable.dev",
            ],
          },
        ],
        faq: [
          {
            q: "I only need a campaign landing?",
            a: "v0. Describe sections, ask for light/dark mode and copy code into your Next on Vercel. Lovable adds backend you do not need.",
          },
          {
            q: "I want CRUD and login for an investor demo?",
            a: "Lovable is usually faster for something clickable with real users on Supabase. Review permissions before sensitive data.",
          },
          {
            q: "Can I use both on the same project?",
            a: "Yes: MVP in Lovable with GitHub sync; new or marketing screens in v0 and merge manually or with Cursor on a branch.",
          },
          {
            q: "Which replaces Cursor?",
            a: "Neither. Both generate; Cursor reviews diffs on a mature repo. Flow: generate here, harden in Cursor (cursor-repo-existente).",
          },
          {
            q: "Where do they fit in the code catalog?",
            a: "In mejores-herramientas-ia-codigo alongside Cursor and Claude; v0 and Lovable are the «from prompt» layer, not the IDE.",
          },
        ],
      },
    },
  },
  {
    slug: "zapier-ai-vs-make",
    toolSlugs: ["zapier", "make"],
    updatedAt: "2026-10-13",
    copy: {
      es: {
        title: "Zapier AI vs Make para automatizar",
        excerpt:
          "Dos referentes no-code: Zapier con Zaps y tareas, Make con escenarios y operaciones. Dónde gana cada uno en precio, lógica, IA e integraciones.",
        verdict:
          "Elige Zapier cuando el flujo es corto (disparador → pocas acciones), el equipo no quiere un canvas y necesitas el conector más mainstream ya publicado — marketing, ventas y ops que conectan CRM, email, Slack y hojas con filtros simples. Elige Make cuando el mismo disparo se ramifica, hay que transformar JSON, iterar listas o optimizar coste por operación en escenarios medianos; ahí el router y la inspección de bundles compensan la curva inicial. Para IA: Zapier empuja describir y depurar Zaps con Copilot/Agents y pasos de modelo en la línea del Zap; Make encaja módulos de IA y AI Agents dentro de un diagrama ya complejo. Combo habitual: prototipo rápido en Zapier; refactor a Make cuando el historial de tareas o la lógica se vuelven inmanejables. Para productividad en el wiki, notion-ai-primer-flujo; para agentes en máquina, hermes-agent-primer-flujo — capas distintas a Zap/Make.",
        rows: [
          {
            label: "Modelo de consumo",
            values: [
              "Tareas por acción exitosa en un Zap (planes por volumen de tareas)",
              "Operaciones por módulo ejecutado (créditos/planes en make.com)",
            ],
          },
          {
            label: "Curva de aprendizaje",
            values: [
              "Baja: lista trigger → acciones, ideal para el primer flujo",
              "Media-alta: canvas, routers e iterators desde el día uno",
            ],
          },
          {
            label: "Editor y lógica",
            values: [
              "Paths y filtros; flujo más lineal en la UI",
              "Routers, bucles, agregadores y JSON en el lienzo",
            ],
          },
          {
            label: "Funciones de IA",
            values: [
              "Copilot, Agents y pasos de IA en el flujo Zap (según plan)",
              "Módulos de IA y AI Agents encadenados en el escenario",
            ],
          },
          {
            label: "Integraciones",
            values: [
              "Catálogo muy amplio y plantillas de Zaps maduras",
              "Miles de apps + HTTP fuerte; algún conector nicho llega después",
            ],
          },
          {
            label: "Datos complejos y errores",
            values: [
              "Formateadores útiles; ramas profundas pueden costar tareas",
              "Inspección de bundle por módulo; mejor para APIs «sucias»",
            ],
          },
          {
            label: "Equipos y gobierno",
            values: [
              "Roles, carpetas compartidas y marketplace orientado a self-service",
              "Carpetas, escenarios compartidos y roles en planes de equipo",
            ],
          },
          {
            label: "Mejor primer proyecto",
            values: [
              "Formulario → hoja o CRM → Slack en una tarde",
              "Webhook → router → dos destinos según campo",
            ],
          },
        ],
        faq: [
          {
            q: "¿Cuál es más barato?",
            a: "Depende del diseño: muchos pasos por disparo penalizan tareas en Zapier; routers en Make multiplican operaciones. Modela tu flujo en papel y mira las páginas de precios oficiales sin asumir cifras fijas.",
          },
          {
            q: "¿Necesito IA en la automatización?",
            a: "Solo si clasificas texto, resumes tickets o extraes campos. Ambos vendors ofrecen pasos de modelo; la IA no sustituye definir disparador, permisos y qué pasa si falla un paso.",
          },
          {
            q: "¿Puedo usar los dos a la vez?",
            a: "Sí. Zapier para integraciones rápidas con partners; Make para el escenario central con lógica pesada. Evita duplicar el mismo disparo sin dueño claro.",
          },
          {
            q: "¿Sustituyen a Notion AI o a un agente CLI?",
            a: "No. Son capa SaaS-to-SaaS. Notion AI vive en páginas; Hermes o Grok Bot en tu entorno de desarrollo o bot.",
          },
          {
            q: "¿Migración Zapier → Make?",
            a: "Rehaz el diagrama módulo a módulo, prueba con datos reales en staging y apaga el Zap antiguo solo cuando el historial de Make esté limpio una semana.",
          },
        ],
      },
      en: {
        title: "Zapier AI vs Make for automation",
        excerpt:
          "Two no-code staples: Zapier with Zaps and tasks, Make with scenarios and operations. Where each wins on pricing, logic, AI and integrations.",
        verdict:
          "Pick Zapier when the flow is short (trigger → few actions), the team does not want a canvas and you need the most mainstream connector already shipped — marketing, sales and ops wiring CRM, email, Slack and sheets with simple filters. Pick Make when the same trigger branches, you must transform JSON, iterate lists or tune cost per operation on medium scenarios; routers and bundle inspection repay the initial curve. For AI: Zapier pushes describing and debugging Zaps with Copilot/Agents and model steps along the Zap; Make fits AI modules and AI Agents inside an already complex diagram. Common combo: fast prototype on Zapier; refactor to Make when task history or logic becomes unmanageable. For wiki productivity, notion-ai-primer-flujo; for machine agents, hermes-agent-primer-flujo — different layers from Zap/Make.",
        rows: [
          {
            label: "Usage model",
            values: [
              "Tasks per successful action in a Zap (plans by task volume)",
              "Operations per module run (credits/plans on make.com)",
            ],
          },
          {
            label: "Learning curve",
            values: [
              "Low: trigger → actions list, ideal for a first flow",
              "Medium-high: canvas, routers and iterators from day one",
            ],
          },
          {
            label: "Editor and logic",
            values: [
              "Paths and filters; more linear flow in the UI",
              "Routers, loops, aggregators and JSON on the canvas",
            ],
          },
          {
            label: "AI features",
            values: [
              "Copilot, Agents and AI steps on the Zap (per plan)",
              "AI modules and AI Agents chained in the scenario",
            ],
          },
          {
            label: "Integrations",
            values: [
              "Very large catalog and mature Zap templates",
              "Thousands of apps + strong HTTP; some niche connectors land later",
            ],
          },
          {
            label: "Complex data and errors",
            values: [
              "Helpful formatters; deep branches can cost tasks",
              "Per-module bundle inspection; better for «messy» APIs",
            ],
          },
          {
            label: "Teams and governance",
            values: [
              "Roles, shared folders and marketplace geared to self-service",
              "Folders, shared scenarios and roles on team plans",
            ],
          },
          {
            label: "Best first project",
            values: [
              "Form → sheet or CRM → Slack in one afternoon",
              "Webhook → router → two destinations by field",
            ],
          },
        ],
        faq: [
          {
            q: "Which is cheaper?",
            a: "It depends on design: many steps per trigger hurt Zapier tasks; routers on Make multiply operations. Sketch the flow on paper and read official pricing pages without assuming fixed numbers.",
          },
          {
            q: "Do I need AI in automation?",
            a: "Only if you classify text, summarize tickets or extract fields. Both vendors offer model steps; AI does not replace defining trigger, permissions and failure behavior.",
          },
          {
            q: "Can I use both?",
            a: "Yes. Zapier for quick partner integrations; Make for the central scenario with heavy logic. Avoid duplicating the same trigger without a clear owner.",
          },
          {
            q: "Do they replace Notion AI or a CLI agent?",
            a: "No. They are SaaS-to-SaaS layers. Notion AI lives on pages; Hermes or Grok Bot in your dev or bot environment.",
          },
          {
            q: "Zapier → Make migration?",
            a: "Rebuild the diagram module by module, test with real staging data and retire the old Zap only after Make history is clean for a week.",
          },
        ],
      },
    },
  },
  {
    slug: "notebooklm-vs-chatgpt-projects",
    toolSlugs: ["notebooklm", "chatgpt"],
    updatedAt: "2026-10-16",
    copy: {
      es: {
        title: "NotebookLM vs ChatGPT Projects para estudiar documentos",
        excerpt:
          "Cuaderno con citas solo de tus fuentes frente a un Project con archivos, instrucciones e hilos de chat. Cuál usar para repasar material, preparar un examen o mantener un trabajo en curso.",
        verdict:
          "Elige NotebookLM cuando el objetivo es dominar un conjunto fijo de material que ya tienes (PDFs, Docs, vídeos, notas) y necesitas respuestas con citas al pasaje, briefing en Studio o repaso en audio sin mezclar la web abierta. Elige ChatGPT Projects cuando el estudio es parte de un trabajo continuo: mismas instrucciones de tono y formato, varios hilos en paralelo, redacción de entregables, búsqueda web o preguntas generales además de los archivos del proyecto. Combo habitual: corpus y mapa mental con citas en NotebookLM; borradores, variantes y seguimiento semanal en un Project. Primeros pasos: notebooklm-primer-briefing y notebooklm-audio-overview para el cuaderno; chatgpt-projects-primer-flujo para montar el contenedor en ChatGPT.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Estudiar un paquete cerrado de fuentes con citas obligatorias",
              "Proyecto largo con archivos + instrucciones + chat general",
            ],
          },
          {
            label: "Anclaje a fuentes",
            values: [
              "Solo lo que subes al cuaderno; citas al fragmento",
              "Archivos del Project + contexto que pegas; sin citas automáticas al PDF",
            ],
          },
          {
            label: "Formato de estudio",
            values: [
              "Guías, FAQ, mapas y Audio Overview en Studio",
              "Preguntas libres, tablas, borradores y variantes en el hilo",
            ],
          },
          {
            label: "Hilos y continuidad",
            values: [
              "Un cuaderno por tema; el chat gira en torno a esas fuentes",
              "Varios chats dentro del Project heredan instrucciones y archivos",
            ],
          },
          {
            label: "Más allá del material subido",
            values: [
              "No sustituye búsqueda web amplia (otra herramienta)",
              "Búsqueda, voz, imágenes y tareas generales según plan",
            ],
          },
          {
            label: "Ecosistema",
            values: [
              "Cuenta Google; encaja con Drive y Docs del equipo",
              "Cuenta OpenAI; GPTs y el resto del chat fuera del Project",
            ],
          },
          {
            label: "Riesgo principal",
            values: [
              "Mezclar temas en un solo cuaderno y confundir citas",
              "Asumir que «recuerda» un archivo que no está en el Project",
            ],
          },
        ],
        faq: [
          {
            q: "¿Puedo estudiar para un examen solo con ChatGPT Projects?",
            a: "Sí si subes el temario y defines instrucciones claras, pero las citas al PDF no son el producto central: conviene contrastar afirmaciones abriendo el archivo. Para «solo responde con mis apuntes y dime en qué página», NotebookLM suele ser más directo.",
          },
          {
            q: "¿NotebookLM sustituye a un Project de ChatGPT?",
            a: "No del todo. NotebookLM gana en síntesis citada y repaso de fuentes fijas. Un Project gana cuando además redactas entregables, alternas varios hilos o mezclas estudio con trabajo del día a día en el mismo contenedor.",
          },
          {
            q: "¿Cuántas fuentes o archivos meto?",
            a: "En ambos conviene un alcance acotado por entregable (un examen, un informe). En NotebookLM, mezclar temas en un cuaderno diluye las respuestas; en ChatGPT, archivos irrelevantes ensucian el contexto. Sin cifras fijas: empieza poco y sube solo lo que consultas.",
          },
          {
            q: "¿Y el Audio Overview de NotebookLM?",
            a: "Sirve para repasar en audio el material ya indexado en el cuaderno, con un briefing previo en Studio. No es un sustituto de tomar apuntes en ChatGPT: son capas distintas (repaso pasivo vs redacción activa). Ver notebooklm-audio-overview.",
          },
          {
            q: "¿Los dos a la vez?",
            a: "Es habitual: NotebookLM para mapa y citas del corpus; Project de ChatGPT para practicar redacción, simular preguntas abiertas o seguir el curso con instrucciones que no cambian cada semana.",
          },
        ],
      },
      en: {
        title: "NotebookLM vs ChatGPT Projects for studying documents",
        excerpt:
          "A notebook with citations only from your sources vs a Project with files, instructions and chat threads. Which to use to review material, prep for an exam or keep ongoing work on track.",
        verdict:
          "Pick NotebookLM when the goal is to master a fixed set of material you already have (PDFs, Docs, videos, notes) and you need answers with passage-level citations, Studio briefings or audio review without blending in the open web. Pick ChatGPT Projects when studying is part of ongoing work: same tone and format instructions, several parallel threads, drafting deliverables, web search or general questions on top of project files. Common combo: corpus and cited map in NotebookLM; drafts, variants and weekly follow-up in a Project. First steps: notebooklm-primer-briefing and notebooklm-audio-overview for the notebook; chatgpt-projects-primer-flujo to set up the ChatGPT container.",
        rows: [
          {
            label: "Best for",
            values: [
              "Studying a closed pack of sources with mandatory citations",
              "Long-running work with files + instructions + general chat",
            ],
          },
          {
            label: "Source anchoring",
            values: [
              "Only what you upload to the notebook; citations to the passage",
              "Project files + pasted context; no automatic PDF passage cites",
            ],
          },
          {
            label: "Study outputs",
            values: [
              "Guides, FAQ, maps and Audio Overview in Studio",
              "Free-form questions, tables, drafts and variants in the thread",
            ],
          },
          {
            label: "Threads and continuity",
            values: [
              "One notebook per topic; chat revolves around those sources",
              "Several chats inside the Project inherit instructions and files",
            ],
          },
          {
            label: "Beyond uploaded material",
            values: [
              "Does not replace wide web search (use another tool)",
              "Search, voice, images and general tasks per plan",
            ],
          },
          {
            label: "Ecosystem",
            values: [
              "Google account; fits team Drive and Docs",
              "OpenAI account; GPTs and the rest of chat outside the Project",
            ],
          },
          {
            label: "Main risk",
            values: [
              "Mixing topics in one notebook and confusing citations",
              "Assuming it «remembers» a file that is not in the Project",
            ],
          },
        ],
        faq: [
          {
            q: "Can I prep for an exam using only ChatGPT Projects?",
            a: "Yes if you upload the syllabus and set clear instructions, but citations back to the PDF are not the core product: you should cross-check claims by opening the file. For «only answer from my notes and tell me which page», NotebookLM is usually more direct.",
          },
          {
            q: "Does NotebookLM replace a ChatGPT Project?",
            a: "Not entirely. NotebookLM wins on cited synthesis and review of fixed sources. A Project wins when you also draft deliverables, run several threads or mix study with day-to-day work in the same container.",
          },
          {
            q: "How many sources or files should I add?",
            a: "Both work better with a tight scope per deliverable (one exam, one report). On NotebookLM, mixing topics in one notebook dilutes answers; on ChatGPT, irrelevant files clutter context. No fixed numbers: start small and add only what you query.",
          },
          {
            q: "What about NotebookLM Audio Overview?",
            a: "It helps you review in audio material already indexed in the notebook, after a briefing in Studio. It is not a substitute for taking notes in ChatGPT: different layers (passive review vs active drafting). See notebooklm-audio-overview.",
          },
          {
            q: "Use both?",
            a: "Common pattern: NotebookLM for map and citations over the corpus; a ChatGPT Project to practice writing, simulate open questions or follow the course with instructions that do not change every week.",
          },
        ],
      },
    },
  },
  {
    slug: "claude-projects-vs-chatgpt-projects",
    toolSlugs: ["claude", "chatgpt"],
    updatedAt: "2026-10-21",
    copy: {
      es: {
        title: "Claude Projects vs ChatGPT Projects",
        excerpt:
          "Dos contenedores con instrucciones, archivos y chats agrupados: uno en claude.ai orientado a conocimiento compartido y escritura; otro en chatgpt.com con memoria del proyecto y colaboración amplia. Cuál montar para un cliente, un informe o un trabajo de semanas.",
        verdict:
          "Elige Claude Projects cuando tu equipo ya trabaja en claude.ai, el entregable es texto largo o documentos con tono uniforme y quieres un panel de conocimiento claro (instrucciones + archivos que aplican a todos los chats del proyecto). En planes de pago, el modo RAG amplía el conocimiento cuando el volumen de archivos crece. Elige ChatGPT Projects cuando necesitas varios hilos que sigan apoyándose en el historial del mismo contenedor, compartir el proyecto con personas fuera de un workspace Enterprise de Anthropic (planes Free en adelante, según ajustes) o acotar memoria solo al proyecto con project-only memory — útil en equipos mixtos o trabajo sensible. No son excluyentes: muchos equipos mantienen un Project por herramienta y por caso. Primer contenedor: claude-projects-primer-flujo y chatgpt-projects-primer-flujo; si el Project de ChatGPT ya dura semanas, chatgpt-projects-organizar-trabajo.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Briefs repetidos, informes y docs con instrucciones + archivos de referencia en claude.ai",
              "Trabajo continuo en chatgpt.com: varios chats, archivos, búsqueda o GPTs en el mismo hábito",
            ],
          },
          {
            label: "Instrucciones y fuentes",
            values: [
              "Instrucciones del proyecto + base de conocimiento (subidas o Drive); aplican a cada chat nuevo dentro del proyecto",
              "Instrucciones en Project settings + archivos o texto pegado; sustituyen custom instructions globales mientras trabajas aquí",
            ],
          },
          {
            label: "Contexto entre chats del proyecto",
            values: [
              "Lo subido al conocimiento del proyecto sí; el hilo de un chat no se comparte con otro salvo que viva en esa base",
              "Memoria del proyecto: los chats pueden usar otros hilos y archivos del mismo Project (default o solo del proyecto)",
            ],
          },
          {
            label: "Memoria y límites de contexto",
            values: [
              "Memoria por proyecto; opción de separar de la memoria de cuenta; RAG automático en planes de pago si el conocimiento crece",
              "Elige default memory o project-only al crear (cambiable después); proyectos compartidos quedan en solo del proyecto",
            ],
          },
          {
            label: "Compartir y equipo",
            values: [
              "Compartir en planes Team y Enterprise (visibilidad org o invitados con ver/editar)",
              "Compartir en planes admitidos (incl. Free según workspace); acceso chat o edit; memoria aislada del miembro",
            ],
          },
          {
            label: "Organización a largo plazo",
            values: [
              "Mover chats al proyecto, archivar proyectos terminados; cuenta gratuita con tope bajo de proyectos creados",
              "Mover chats al proyecto, rutina semanal de archivos e instrucciones; límites de archivos según plan",
            ],
          },
          {
            label: "Riesgo principal",
            values: [
              "Asumir que un chat «recuerda» lo dicho en otro sin haberlo volcado al conocimiento del proyecto",
              "Mezclar memoria global con un caso sensible o olvidar qué hilos quedaron fuera del Project",
            ],
          },
        ],
        faq: [
          {
            q: "¿Son lo mismo que un chat suelto con memoria activada?",
            a: "No. Ambos agrupan instrucciones y archivos para un mismo esfuerzo. Un chat suelto no hereda automáticamente el paquete de reglas y fuentes del proyecto. Los tutoriales claude-projects-primer-flujo y chatgpt-projects-primer-flujo montan el contenedor paso a paso.",
          },
          {
            q: "¿Puedo tener un Project en Claude y otro en ChatGPT para el mismo cliente?",
            a: "Sí, y a veces conviene: un equipo en claude.ai y otro en chatgpt.com. Alinea instrucciones y nombres de archivos en ambos y evita mezclar datos sensibles en cuentas que no controlas. No dupliques el mismo hilo en dos sitios sin dueño claro.",
          },
          {
            q: "¿Cuál comparte mejor con compañeros?",
            a: "ChatGPT ofrece invitaciones y enlaces en más planes de consumo y equipos pequeños. Claude concentra el compartir organizacional en Team y Enterprise. Revisa los permisos (solo ver vs editar) antes de subir contratos.",
          },
          {
            q: "¿Qué pasa con la memoria entre proyectos?",
            a: "En ChatGPT, project-only memory acota el contexto al Project; los compartidos van en ese modo. En Claude, cada proyecto tiene memoria propia y puedes limitar el uso de la memoria de cuenta dentro del proyecto. Ninguno sustituye una wiki: son contenedores de chat.",
          },
          {
            q: "¿Y si el Project de ChatGPT ya tiene muchos hilos y archivos viejos?",
            a: "No hace falta borrarlo: separa instrucciones estables de reglas operativas, limpia fuentes obsoletas y nombra chats por fase. El flujo chatgpt-projects-organizar-trabajo está pensado para eso, después de chatgpt-projects-primer-flujo.",
          },
        ],
      },
      en: {
        title: "Claude Projects vs ChatGPT Projects",
        excerpt:
          "Two containers with instructions, files and grouped chats: one on claude.ai built around shared knowledge and writing; one on chatgpt.com with project memory and broad sharing. Which to set up for a client, a report or work that runs for weeks.",
        verdict:
          "Pick Claude Projects when your team already works on claude.ai, the deliverable is long-form text or documents with steady tone and you want a clear knowledge panel (instructions + files that apply to every chat in the project). On paid plans, RAG mode expands knowledge when file volume grows. Pick ChatGPT Projects when you need several threads that keep drawing on the same container’s history, sharing the project with people outside an Anthropic Enterprise workspace (Free plans and up, per settings) or bounding memory to the project with project-only memory — useful for mixed teams or sensitive work. They are not mutually exclusive: many teams keep one Project per tool and per case. First container: claude-projects-primer-flujo and chatgpt-projects-primer-flujo; if a ChatGPT Project already runs for weeks, chatgpt-projects-organizar-trabajo.",
        rows: [
          {
            label: "Best for",
            values: [
              "Repeated briefs, reports and docs with instructions + reference files on claude.ai",
              "Ongoing work on chatgpt.com: several chats, files, search or GPTs in the same habit",
            ],
          },
          {
            label: "Instructions and sources",
            values: [
              "Project instructions + knowledge base (uploads or Drive); apply to each new chat inside the project",
              "Instructions in Project settings + files or pasted text; override global custom instructions while you work here",
            ],
          },
          {
            label: "Context across project chats",
            values: [
              "What you add to project knowledge yes; one chat thread is not shared with another unless it lives in that base",
              "Project memory: chats can use other threads and files in the same Project (default or project-only)",
            ],
          },
          {
            label: "Memory and context limits",
            values: [
              "Per-project memory; option to separate from account memory; automatic RAG on paid plans as knowledge grows",
              "Choose default or project-only memory at creation (changeable later); shared projects stay project-only",
            ],
          },
          {
            label: "Sharing and teams",
            values: [
              "Sharing on Team and Enterprise plans (org visibility or invitees with view/edit)",
              "Sharing on supported plans (including Free per workspace); chat or edit access; member memory isolated",
            ],
          },
          {
            label: "Long-term organization",
            values: [
              "Move chats into the project, archive finished projects; free tier caps how many projects you can create",
              "Move chats into the project, weekly file and instruction hygiene; file limits depend on plan",
            ],
          },
          {
            label: "Main risk",
            values: [
              "Assuming one chat «remembers» another thread without moving that into project knowledge",
              "Blending global memory with a sensitive case or leaving key threads outside the Project",
            ],
          },
        ],
        faq: [
          {
            q: "Are these the same as a loose chat with memory on?",
            a: "No. Both group instructions and files for one body of work. A loose chat does not automatically inherit the project’s rules and sources. Tutorials claude-projects-primer-flujo and chatgpt-projects-primer-flujo walk through building the container.",
          },
          {
            q: "Can I run a Project in Claude and another in ChatGPT for the same client?",
            a: "Yes, and sometimes that helps when teams split across claude.ai and chatgpt.com. Align instructions and filenames in both and avoid putting sensitive data on accounts you do not control. Do not duplicate the same thread in two places without a clear owner.",
          },
          {
            q: "Which shares better with teammates?",
            a: "ChatGPT offers invites and links on more consumer and small-team plans. Claude focuses org sharing on Team and Enterprise. Check view vs edit permissions before uploading contracts.",
          },
          {
            q: "What about memory across projects?",
            a: "On ChatGPT, project-only memory keeps context inside the Project; shared ones use that mode. On Claude, each project has its own memory and you can limit use of account memory inside the project. Neither replaces a wiki — they are chat containers.",
          },
          {
            q: "What if a ChatGPT Project already has many threads and stale files?",
            a: "You do not have to delete it: split stable instructions from operating rules, remove obsolete sources and name chats by phase. Flow chatgpt-projects-organizar-trabajo targets that, after chatgpt-projects-primer-flujo.",
          },
        ],
      },
    },
  },
  {
    slug: "grok-vs-claude-diario",
    toolSlugs: ["grok", "claude"],
    updatedAt: "2026-10-28",
    copy: {
      es: {
        title: "Grok vs Claude para el día a día",
        excerpt:
          "Dos asistentes para el escritorio: uno para el pulso de hoy, la voz y lo que circula en X; el otro para documentos, Projects y un texto que vas a reescribir.",
        verdict:
          "Elige Grok cuando el día es un recap, una pregunta de lo que está pasando o un mensaje corto en tono directo: el asistente está en la web, en las apps de iOS y Android y dentro de X, y la página de producto describe búsqueda en la web y en X, voz e imagen en el mismo hilo. Elige Claude cuando el entregable es un documento, un informe o un texto que vas a pasar varias veces: Projects guardan instrucciones y archivos (hasta cinco en el plan gratis; en planes de pago la ayuda de Anthropic describe un modo RAG que amplía el conocimiento), y Artifacts, Claude Docs y la búsqueda web están en el plan gratis. Combo habitual: contraste y actualidad en Grok, la pieza que vas a enviar en Claude. Si ya comparaste Grok con ChatGPT, sigue en grok-vs-chatgpt; para escritura larga de Claude frente a ChatGPT, claude-vs-chatgpt-escritura.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Recaps, actualidad y mensajes cortos con tono directo",
              "Documentos, edición por capas y encargos con contexto guardado",
            ],
          },
          {
            label: "Dónde lo abres",
            values: [
              "Web, apps de iOS y Android, y el servicio Grok dentro de X",
              "Web, iOS, Android y escritorio",
            ],
          },
          {
            label: "Actualidad",
            values: [
              "Búsqueda en la web y en X en vivo, con citas, según la página de producto",
              "Búsqueda web en Free, Pro y Max. Research, la pasada más larga, está en Pro y Max",
            ],
          },
          {
            label: "Escritura del día",
            values: [
              "Chat para redactar, más un canvas de escritura con sugerencias en línea e instrucciones de estilo",
              "Escribir, editar y crear. Artifacts y Claude Docs en todos los planes individuales; el tono fijo va en las instrucciones de un Project",
            ],
          },
          {
            label: "Contexto que se queda",
            values: [
              "Memoria entre chats e instrucciones personalizadas. La FAQ de la web y las apps menciona Projects en el cliente web principal, sin documentar una base de conocimiento con RAG",
              "Memoria en todos los planes. Projects con instrucciones y archivos: hasta cinco en gratis. En Pro, Max, Team y Enterprise, RAG amplía el conocimiento cerca del límite de contexto (la ayuda dice hasta 10 veces)",
            ],
          },
          {
            label: "Archivos",
            values: [
              "Subida en el chat (web, iOS y Android): PDF, DOCX, hojas, imágenes, audio y más. La FAQ orienta la mayoría de archivos a 150 MB y avisa de que los muy largos se resumen o se parten",
              "Documentos, texto o código en la base de conocimiento de un Project. Crear y editar archivos con ejecución de código está en Free, Pro y Max",
            ],
          },
          {
            label: "Voz, imagen y conectores",
            values: [
              "Voz en el chat; imágenes y vídeo con Imagine en el mismo hilo. Conectores para todos los usuarios: Gmail y Calendar, Drive, Outlook, Teams, OneDrive, SharePoint, Salesforce, más catálogo o MCP propio",
              "Modo de voz y conectores en Free, Pro y Max. Para piezas que se editan fuera del hilo: Artifacts, Docs, Slides y Design en esos mismos planes",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Gratis para empezar. SuperGrok sube límites con un cupo semanal compartido (chat, Imagine, voz y otros productos de Grok). Si se agota, chat y voz siguen con los límites del gratis",
              "Gratis con límites de uso. Pro suma más uso, Research y tareas que puedes encargar o programar. Max ofrece 5x o 20x el uso de Pro",
            ],
          },
        ],
        faq: [
          {
            q: "¿Puedo quedarme con uno solo para el día a día?",
            a: "Si el día es actualidad, recaps y mensajes cortos, Grok cubre ese tramo sin montar un Project. Si el día es reescribir documentos y guardar instrucciones por encargo, Claude es el que tiene Projects, Artifacts y Docs en el flujo de escritura. Mucha gente deja el otro en el plan gratis para contrastar un párrafo. El eje con ChatGPT está en grok-vs-chatgpt y en claude-vs-chatgpt-escritura.",
          },
          {
            q: "¿Cuál para emails y mensajes cortos?",
            a: "Grok, si quieres un tono directo y ya estás en la web, la app o dentro de X. Claude, si el mensaje sale de un Project con instrucciones de voz o de un hilo de Docs. En los dos, separa asunto y cuerpo y no publiques una cifra que no hayas contrastado.",
          },
          {
            q: "¿Cuál para un informe o un documento largo?",
            a: "Claude. Sube el material al Project, fija el tono en las instrucciones y edita por bloques; en planes de pago el conocimiento puede pasar a RAG. Grok resume un PDF en el chat (la FAQ avisa de que los documentos muy largos se tratan por partes), pero el contenedor para repetir el encargo está descrito en Claude. Primer flujo: claude-briefing-documento. Si comparas el contenedor con el de ChatGPT, claude-projects-vs-chatgpt-projects.",
          },
          {
            q: "¿Cuál para saber qué está pasando hoy?",
            a: "Grok: la página de producto describe búsqueda en la web y en X en vivo. Abre las citas antes de repetir una cifra. El flujo grok-busqueda-tiempo-real recorre ese contraste. Claude con búsqueda web encaja si ya redactas en el mismo hilo y solo necesitas un dato, no como radar de lo que circula en X.",
          },
          {
            q: "¿Hace falta un plan de pago?",
            a: "No para probar. Grok es gratis para empezar; SuperGrok sube límites con un cupo semanal y, si se agota, chat y voz siguen en los límites del gratis. Claude es gratis con tope de uso y hasta cinco Projects; Pro añade más uso y Research, y Max multiplica el uso de Pro (5x o 20x). El importe cambia: míralo en la página de planes de xAI y en la de Anthropic.",
          },
        ],
      },
      en: {
        title: "Grok vs Claude for daily work",
        excerpt:
          "Two assistants for the desk: one for today’s pulse, voice and what is moving on X; the other for documents, Projects and a text you will rewrite.",
        verdict:
          "Pick Grok when the day is a recap, a «what is happening» question or a short message in a direct tone: the assistant lives on the web, in the iOS and Android apps and inside X, and the product page describes web and X search, voice and image in the same thread. Pick Claude when the deliverable is a document, a report or a text you will pass several times: Projects store instructions and files (up to five on the free plan; on paid plans Anthropic’s help describes a RAG mode that expands knowledge), and Artifacts, Claude Docs and web search are on the free plan. Usual combo: contrast and current events in Grok, the piece you will send in Claude. If you already compared Grok with ChatGPT, continue at grok-vs-chatgpt; for Claude’s long-form writing against ChatGPT, claude-vs-chatgpt-escritura.",
        rows: [
          {
            label: "Best for",
            values: [
              "Recaps, current events and short messages in a direct tone",
              "Documents, layered edits and jobs with saved context",
            ],
          },
          {
            label: "Where you open it",
            values: [
              "Web, iOS and Android apps, and the Grok service inside X",
              "Web, iOS, Android and desktop",
            ],
          },
          {
            label: "Current events",
            values: [
              "Live web and X search, with citations, as described on the product page",
              "Web search on Free, Pro and Max. Research, the longer pass, is on Pro and Max",
            ],
          },
          {
            label: "Daily writing",
            values: [
              "Chat for drafting, plus a writing canvas with inline suggestions and style instructions",
              "Write, edit and create. Artifacts and Claude Docs on every individual plan; a fixed tone lives in Project instructions",
            ],
          },
          {
            label: "Context that stays",
            values: [
              "Memory across chats and custom instructions. The web and apps FAQ mentions Projects on the main web client, without documenting a RAG knowledge base",
              "Memory on every plan. Projects with instructions and files: up to five on free. On Pro, Max, Team and Enterprise, RAG expands knowledge near the context limit (help says up to 10 times)",
            ],
          },
          {
            label: "Files",
            values: [
              "Upload in chat (web, iOS and Android): PDF, DOCX, spreadsheets, images, audio and more. The FAQ puts most files at 150 MB and warns that very long ones are summarized or split",
              "Documents, text or code in a Project knowledge base. Create and edit files with code execution on Free, Pro and Max",
            ],
          },
          {
            label: "Voice, image and connectors",
            values: [
              "Voice in chat; images and video with Imagine in the same thread. Connectors for every user: Gmail and Calendar, Drive, Outlook, Teams, OneDrive, SharePoint, Salesforce, plus a catalog or your own MCP",
              "Voice mode and connectors on Free, Pro and Max. For pieces you edit outside the thread: Artifacts, Docs, Slides and Design on those same plans",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Free to start. SuperGrok raises limits with a shared weekly pool (chat, Imagine, voice and other Grok products). If it runs out, chat and voice stay on the free limits",
              "Free with usage caps. Pro adds more usage, Research and tasks you can hand off or schedule. Max offers 5x or 20x Pro usage",
            ],
          },
        ],
        faq: [
          {
            q: "Can I keep just one for daily work?",
            a: "If the day is current events, recaps and short messages, Grok covers that stretch without a Project. If the day is rewriting documents and saving instructions per job, Claude is the one with Projects, Artifacts and Docs in the writing flow. Many people leave the other on the free plan to contrast a paragraph. The ChatGPT axis is grok-vs-chatgpt and claude-vs-chatgpt-escritura.",
          },
          {
            q: "Which one for email and short messages?",
            a: "Grok, if you want a direct tone and you are already on the web, the app or inside X. Claude, if the message comes out of a Project with voice instructions or a Docs thread. In both, split subject and body and do not publish a figure you have not checked.",
          },
          {
            q: "Which one for a report or a long document?",
            a: "Claude. Upload the material to the Project, pin tone in the instructions and edit in blocks; on paid plans knowledge can switch to RAG. Grok summarizes a PDF in chat (the FAQ warns that very long documents are handled in parts), but the container for repeating the job is described on Claude. First flow: claude-briefing-documento. If you compare that container with ChatGPT’s, claude-projects-vs-chatgpt-projects.",
          },
          {
            q: "Which one to see what is happening today?",
            a: "Grok: the product page describes live web and X search. Open the citations before you repeat a figure. The flow grok-busqueda-tiempo-real walks through that check. Claude with web search fits when you are already drafting in the same thread and only need one fact, not as a radar for what is moving on X.",
          },
          {
            q: "Do I need a paid plan?",
            a: "Not to try them. Grok is free to start; SuperGrok raises limits with a weekly pool and, if it runs out, chat and voice stay on the free limits. Claude is free with a usage cap and up to five Projects; Pro adds more usage and Research, and Max multiplies Pro usage (5x or 20x). The amount changes: check it on the xAI plans page and on Anthropic’s.",
          },
        ],
      },
    },
  },
  {
    slug: "notebooklm-vs-perplexity-investigacion",
    toolSlugs: ["notebooklm", "perplexity"],
    updatedAt: "2026-11-02",
    copy: {
      es: {
        title: "NotebookLM vs Perplexity para investigar",
        excerpt:
          "Un cuaderno anclado a las fuentes que tú eliges frente a una búsqueda en la web con citas. No cubren el mismo tramo de una investigación.",
        verdict:
          "Elige Perplexity cuando aún no tienes el material: pregunta con fecha, geografía y exclusiones, mapa con citas y al menos dos fuentes primarias abiertas. El método está en perplexity-investigacion-con-fuentes; si el tema dura días, guarda los hilos en un Project con perplexity-collections. Elige NotebookLM cuando las fuentes ya están elegidas y quieres respuestas citadas al pasaje, un briefing en Studio o un repaso en audio, sin que cada pregunta salga a la web abierta. Primer cuaderno: notebooklm-primer-briefing; el audio, notebooklm-audio-overview. Combo habitual: Perplexity para encontrar y contrastar; NotebookLM para el corpus que te quedas. Si el siguiente paso es redactar con instrucciones fijas, el eje con ChatGPT Projects está en notebooklm-vs-chatgpt-projects.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Interrogar un paquete de fuentes ya elegido, con cita al pasaje",
              "Mapear qué se ha publicado y quién lo dice, antes de tener el corpus",
            ],
          },
          {
            label: "Origen de la respuesta",
            values: [
              "Las fuentes del cuaderno (lo que subes, pegas o importas), con cita al pasaje",
              "Una búsqueda en la web al preguntar, resumida con citas a esos enlaces",
            ],
          },
          {
            label: "Citas",
            values: [
              "Fragmento de tu PDF, Doc, URL o vídeo; se abre en el visor del cuaderno",
              "Número junto a la frase que apunta a un enlace. A veces es un recorte, no el estudio",
            ],
          },
          {
            label: "Tema nuevo",
            values: [
              "Puedes traer páginas de la web e importar las que revises; el trabajo queda en el cuaderno",
              "Es el primer paso: pregunta acotada y fuentes que abres fuera del chat",
            ],
          },
          {
            label: "Material que ya tienes",
            values: [
              "PDF, Docs, URL, YouTube público, texto pegado o audio que añades al cuaderno",
              "Archivo en la sesión o en un Project, con la web en el mismo hilo si la dejas activa",
            ],
          },
          {
            label: "Dónde se queda",
            values: [
              "Un cuaderno por tema: fuentes, chat y Studio (briefing, FAQ, guía, audio)",
              "Hilos de búsqueda. Un Project agrupa hilos, instrucciones y archivos del tema",
            ],
          },
          {
            label: "Riesgo principal",
            values: [
              "Fuentes flojas o temas mezclados: la cita parece sólida y el pasaje no lo es",
              "Copiar el párrafo sin abrir dos fuentes y citar a Perplexity como si fuera la fuente",
            ],
          },
        ],
        faq: [
          {
            q: "¿Empiezo en NotebookLM si no tengo documentos?",
            a: "No. Sin fuentes propias o enlaces que ya confíes, el cuaderno no tiene de qué citar. Empieza en Perplexity con perplexity-investigacion-con-fuentes: pregunta acotada, citas y dos fuentes abiertas. Pasa a NotebookLM cuando sepas qué PDFs, Docs o URLs vas a interrogar.",
          },
          {
            q: "¿NotebookLM sustituye la búsqueda de Perplexity?",
            a: "No. La ayuda de Google describe el chat apoyado en las fuentes del cuaderno, con cita al pasaje. Puedes descubrir páginas en la web e importar las que elijas; eso alimenta el cuaderno, no devuelve un mapa de lo publicado en cada pregunta. Para ese mapa, Perplexity.",
          },
          {
            q: "¿Y si el PDF es interno y Perplexity no lo ve en la web?",
            a: "Súbelo a la sesión o a un Project y pregunta ahí; puedes dejar la web activa en el mismo hilo. Si el trabajo es quedarte dentro de ese archivo y de otros que elijas, con cita al pasaje y un briefing, NotebookLM encaja mejor. Cuando la evidencia está en internet, el hábito de abrir fuentes sigue siendo el de perplexity-investigacion-con-fuentes.",
          },
          {
            q: "¿Puedo pegar el resumen en el informe?",
            a: "No como fuente. En NotebookLM abre la cita y comprueba el pasaje; en Perplexity abre el enlace, anota autor y fecha, y escribe los huecos. El entregable se redacta fuera. Ni «según NotebookLM» ni «según Perplexity» valen como referencia.",
          },
          {
            q: "¿Tiene sentido usar los dos, y qué es Collections?",
            a: "Sí, en ese orden: Perplexity para encontrar y contrastar; NotebookLM para el corpus que te quedas (notebooklm-primer-briefing y, si quieres repaso en audio, notebooklm-audio-overview). Collections es el nombre antiguo: hoy son Projects (antes Spaces). Cómo agrupar hilos: perplexity-collections. Si comparas el cuaderno con un contenedor de redacción, notebooklm-vs-chatgpt-projects.",
          },
        ],
      },
      en: {
        title: "NotebookLM vs Perplexity for research",
        excerpt:
          "A notebook grounded in sources you choose versus web search with citations. They do not cover the same stretch of an investigation.",
        verdict:
          "Pick Perplexity when you do not have the material yet: a question with a date, a geography and exclusions, a cited map and at least two primary sources opened. The method is perplexity-investigacion-con-fuentes; if the topic lasts days, keep the threads in a Project with perplexity-collections. Pick NotebookLM when the sources are already chosen and you want answers cited to the passage, a Studio briefing or an audio review, without every question going out to the open web. First notebook: notebooklm-primer-briefing; the audio, notebooklm-audio-overview. Usual combo: Perplexity to find and cross-check; NotebookLM for the corpus you keep. If the next step is drafting with fixed instructions, the axis with ChatGPT Projects is notebooklm-vs-chatgpt-projects.",
        rows: [
          {
            label: "Best for",
            values: [
              "Querying a chosen pack of sources, with a citation to the passage",
              "Mapping what was published and who said it, before you have a corpus",
            ],
          },
          {
            label: "Where the answer comes from",
            values: [
              "The notebook’s sources (what you upload, paste or import), cited to the passage",
              "A web search at question time, summarized with citations to those links",
            ],
          },
          {
            label: "Citations",
            values: [
              "A fragment of your PDF, Doc, URL or video; it opens in the notebook viewer",
              "A number next to the sentence that points to a link. Sometimes a recap, not the study",
            ],
          },
          {
            label: "A new topic",
            values: [
              "You can bring in web pages and import the ones you review; the work stays in the notebook",
              "This is the first step: a narrow question and sources you open outside the chat",
            ],
          },
          {
            label: "Material you already have",
            values: [
              "PDF, Docs, URL, public YouTube, pasted text or audio you add to the notebook",
              "A file in the session or in a Project, with the web in the same thread if you leave it on",
            ],
          },
          {
            label: "Where the work stays",
            values: [
              "One notebook per topic: sources, chat and Studio (briefing, FAQ, guide, audio)",
              "Search threads. A Project groups threads, instructions and files for the topic",
            ],
          },
          {
            label: "Main risk",
            values: [
              "Thin sources or mixed topics: the citation looks solid and the passage is not",
              "Copying the paragraph without opening two sources and citing Perplexity as the source",
            ],
          },
        ],
        faq: [
          {
            q: "Do I start in NotebookLM if I have no documents?",
            a: "No. Without your own sources or links you already trust, the notebook has nothing to cite. Start in Perplexity with perplexity-investigacion-con-fuentes: a narrow question, citations and two opened sources. Move to NotebookLM once you know which PDFs, Docs or URLs you will query.",
          },
          {
            q: "Does NotebookLM replace Perplexity search?",
            a: "No. Google’s help describes chat grounded in the notebook’s sources, with a citation to the passage. You can discover web pages and import the ones you choose; that feeds the notebook, it does not return a map of what was published on every question. For that map, use Perplexity.",
          },
          {
            q: "What if the PDF is internal and Perplexity cannot see it on the web?",
            a: "Upload it to the session or to a Project and ask there; you can leave the web on in the same thread. If the job is to stay inside that file and others you choose, with a passage citation and a briefing, NotebookLM fits better. When the evidence is on the internet, the habit of opening sources is still perplexity-investigacion-con-fuentes.",
          },
          {
            q: "Can I paste the summary into the report?",
            a: "Not as a source. In NotebookLM, open the citation and check the passage; in Perplexity, open the link, note author and date, and write the gaps. The deliverable is drafted elsewhere. Neither «according to NotebookLM» nor «according to Perplexity» counts as a reference.",
          },
          {
            q: "Does it make sense to use both, and what is Collections?",
            a: "Yes, in that order: Perplexity to find and cross-check; NotebookLM for the corpus you keep (notebooklm-primer-briefing and, for an audio review, notebooklm-audio-overview). Collections is the old name: today they are Projects (formerly Spaces). How to group threads: perplexity-collections. If you compare the notebook with a drafting container, notebooklm-vs-chatgpt-projects.",
          },
        ],
      },
    },
  },
  {
    slug: "cursor-vs-v0-prototipo",
    toolSlugs: ["cursor", "v0"],
    updatedAt: "2026-11-09",
    copy: {
      es: {
        title: "Cursor vs v0 para prototipar una web",
        excerpt:
          "Un agente dentro del repositorio frente a un chat que genera la web, la previsualiza y la publica en Vercel. No cubren el mismo arranque.",
        verdict:
          "Elige v0 cuando todavía no hay repositorio: un chat en v0.app, un prompt, una captura o un archivo de Figma (esa integración está en los planes de pago de v0), preview de la app en Vercel Sandbox y Publish a Vercel. Elige Cursor cuando la web ya es un repo, o el prototipo tiene que quedar como diff que puedes rechazar: instalas el editor, acotas el cambio y apruebas el parche. Combo habitual: la primera versión clicable en v0 y, en cuanto el código está en GitHub, el pulido en Cursor con el método de cursor-como-ide-con-ia. Si la duda es v0 o Lovable en la capa de UI, sigue en v0-vs-lovable-ui.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Una pantalla o un flujo dentro de un repo que ya abres, con diff revisable",
              "La primera web clicable desde un prompt, una captura o Figma, publicada en Vercel",
            ],
          },
          {
            label: "Desde cero",
            values: [
              "Instalas Cursor, abres una carpeta y el agente crea archivos y ejecuta comandos. La guía de inicio pide un cambio pequeño y revisar el diff. La preview visual es el navegador de Cursor sobre la app que esté corriendo. Sin repo, un Cloud Agent puede arrancar con Start from scratch; los planes Free y Plus no incluyen Cloud Agents",
              "Chat nuevo en v0.app y un prompt. La guía de apps full-stack pide empezar por la UI y añadir datos en un prompt aparte. La preview corre la app en Vercel Sandbox, con código de servidor, rutas API y variables",
            ],
          },
          {
            label: "Ajuste visual",
            values: [
              "Design Mode en el navegador del Agents Window: anotas un elemento, un área o un texto de la app en marcha y el agente edita el código. En React, Vue y Svelte incluye el nombre del componente. El cambio se ve si el dev server recarga",
              "Design Mode en la preview: seleccionas un elemento, ajustas tipografía, color, margen o texto, y Apply escribe el cambio en el código como una versión nueva del chat. Solo en el runtime de preview más reciente y en la última versión del chat; no en chats de solo lectura ni en viewport móvil",
            ],
          },
          {
            label: "Stack",
            values: [
              "El del repositorio. No está atado a Next.js",
              "Next.js, React, TypeScript, Tailwind CSS y shadcn/ui. Puede usar otros frameworks; la guía full-stack dice que Next.js da los resultados más fiables. Puede conectar Supabase, Neon, Upstash o Blob",
            ],
          },
          {
            label: "Repo que ya existe",
            values: [
              "Es el caso de la guía de inicio: explicar el repo, un cambio pequeño y revisar el diff. Un Cloud Agent clona el repo, trabaja en otra rama y abre el PR",
              "Importas el GitHub o un ZIP. El chat parte de la rama base y el primer cambio crea una rama de trabajo: no pushea directo a esa base. El stack donde la doc dice que responde con más fiabilidad sigue siendo Next.js",
            ],
          },
          {
            label: "Publicar",
            values: [
              "Cursor no hospeda la web. El diff entra por tu PR y el pipeline del repo",
              "Publish. Sin GitHub, despliega el chat en el proyecto de Vercel. Con GitHub, crea o reutiliza el PR, lo fusiona en la rama base y espera el deploy de producción. Si el repo exige checks o reviews, el merge se queda bloqueado hasta cumplirlos. También puedes exportar el código",
            ],
          },
          {
            label: "Límite práctico",
            values: [
              "Sin la app corriendo, Design Mode no tiene dónde señalar. Un encargo amplio se revisa mal: la guía pide un cambio pequeño y mirar el diff",
              "La FAQ de uso comercial avisa de que el resultado puede estar incompleto o tener bugs, y que tú decides si sirve. Figma solo en planes de pago. Los fallos del agente pueden gastar créditos. Hace falta conexión",
            ],
          },
        ],
        faq: [
          {
            q: "¿Quiero enseñar una landing mañana y no tengo repo?",
            a: "v0. Abre un chat en v0.app, describe las secciones o sube la captura, mira la preview en el sandbox y usa Publish si te vale Vercel. Cursor pide instalar el editor, una carpeta y revisar el diff antes de que haya una URL.",
          },
          {
            q: "¿La web ya está en un repositorio?",
            a: "Cursor. Abre la carpeta, acota el cambio y revisa el diff como en cursor-como-ide-con-ia. v0 puede importar ese GitHub y abrir un PR sin pushear a la rama base, pero la doc dice que los resultados más fiables son en Next.js, React, TypeScript, Tailwind y shadcn/ui.",
          },
          {
            q: "¿Puedo empezar en v0 y seguir en Cursor?",
            a: "Sí. La FAQ de v0 lo describe: conecta el mismo repositorio de GitHub; cuando v0 fusiona el PR, en Cursor haces pull. El método de alcance y diff está en cursor-como-ide-con-ia.",
          },
          {
            q: "¿Design Mode me evita describir la pantalla?",
            a: "No. En los dos señalas algo que ya se ve. En Cursor hace falta el navegador del Agents Window y la app en marcha (Annotate o Cmd+Shift+D; en versiones anteriores al 3.24.18 el botón es un lápiz). En v0, Design Mode solo está en la preview reciente, en la última versión del chat, y no en el viewport móvil ni en chats de solo lectura.",
          },
          {
            q: "¿El código de v0 se puede publicar tal cual, y dónde queda Lovable?",
            a: "La FAQ de Vercel dice que el resultado puede coincidir con el de otros usuarios, estar incompleto o tener bugs, y que tú decides si vale para un uso comercial. Revísalo antes de dejar que Publish fusione en la rama de producción. Si la duda es v0 o Lovable para la UI, la comparativa es v0-vs-lovable-ui.",
          },
        ],
      },
      en: {
        title: "Cursor vs v0 for prototyping a website",
        excerpt:
          "An agent inside the repository versus a chat that generates the site, previews it and publishes it on Vercel. They do not cover the same starting point.",
        verdict:
          "Pick v0 when there is no repository yet: a chat on v0.app, a prompt, a screenshot or a Figma file (that integration is on paid v0 plans), an app preview in Vercel Sandbox and Publish to Vercel. Pick Cursor when the site is already a repo, or the prototype has to land as a diff you can reject: install the editor, scope the change and approve the patch. Usual combo: the first clickable version in v0 and, once the code is on GitHub, the polish in Cursor with the method in cursor-como-ide-con-ia. If the question is v0 or Lovable on the UI layer, continue at v0-vs-lovable-ui.",
        rows: [
          {
            label: "Best for",
            values: [
              "A screen or a flow inside a repo you already open, with a reviewable diff",
              "The first clickable site from a prompt, a screenshot or Figma, published on Vercel",
            ],
          },
          {
            label: "Starting from nothing",
            values: [
              "Install Cursor, open a folder and the agent creates files and runs commands. The quickstart asks for a small change and a diff review. The visual preview is Cursor’s browser on whatever app is running. With no repo, a Cloud Agent can start via Start from scratch; Free and Plus plans do not include Cloud Agents",
              "A new chat on v0.app and a prompt. The full-stack guide says to start with the UI and add data in a separate prompt. The preview runs the app in Vercel Sandbox, with server code, API routes and environment variables",
            ],
          },
          {
            label: "Visual edits",
            values: [
              "Design Mode in the Agents Window browser: you annotate an element, an area or text on the running app and the agent edits the code. React, Vue and Svelte include the component name. You see the change if the dev server reloads",
              "Design Mode on the preview: select an element, adjust type, color, margin or text, and Apply writes the change into the code as a new chat version. Only on the latest preview runtime and the latest chat version; not on read-only chats or mobile viewports",
            ],
          },
          {
            label: "Stack",
            values: [
              "Whatever the repository uses. It is not tied to Next.js",
              "Next.js, React, TypeScript, Tailwind CSS and shadcn/ui. Other frameworks are possible; the full-stack guide says Next.js gives the most reliable results. It can connect Supabase, Neon, Upstash or Blob",
            ],
          },
          {
            label: "A repo you already have",
            values: [
              "This is the quickstart case: explain the repo, make one small change and review the diff. A Cloud Agent clones the repo, works on another branch and opens the PR",
              "Import the GitHub repo or a ZIP. The chat starts from the base branch and the first change creates a working branch: it does not push straight to that base. The stack the docs call most reliable is still Next.js",
            ],
          },
          {
            label: "Shipping",
            values: [
              "Cursor does not host the site. The diff lands through your PR and the repo’s pipeline",
              "Publish. Without GitHub, it deploys the chat to the Vercel project. With GitHub, it creates or reuses the PR, merges it into the base branch and waits for the production deploy. If the repo requires checks or reviews, the merge stays blocked until they pass. You can also export the code",
            ],
          },
          {
            label: "Practical limit",
            values: [
              "With no app running, Design Mode has nothing to point at. A wide brief is hard to review: the quickstart asks for a small change and a look at the diff",
              "The commercial-use FAQ warns that the result may be incomplete or contain bugs, and that you decide whether it is fit to use. Figma is paid plans only. Agent failures can spend credits. It needs a connection",
            ],
          },
        ],
        faq: [
          {
            q: "I need to show a landing tomorrow and I have no repo?",
            a: "v0. Open a chat on v0.app, describe the sections or upload the screenshot, check the sandbox preview and use Publish if Vercel is fine. Cursor means installing the editor, a folder and a diff review before there is a URL.",
          },
          {
            q: "The site is already in a repository?",
            a: "Cursor. Open the folder, scope the change and review the diff as in cursor-como-ide-con-ia. v0 can import that GitHub repo and open a PR without pushing to the base branch, but the docs say the most reliable results are on Next.js, React, TypeScript, Tailwind and shadcn/ui.",
          },
          {
            q: "Can I start in v0 and continue in Cursor?",
            a: "Yes. v0’s FAQ describes it: connect the same GitHub repository; when v0 merges the PR, pull in Cursor. The scope-and-diff method is cursor-como-ide-con-ia.",
          },
          {
            q: "Does Design Mode save me from describing the screen?",
            a: "No. In both you point at something that is already on screen. Cursor needs the Agents Window browser and a running app (Annotate or Cmd+Shift+D; before 3.24.18 the button is a pen). In v0, Design Mode is only on the latest preview, on the latest chat version, and not on a mobile viewport or a read-only chat.",
          },
          {
            q: "Can I publish v0’s code as-is, and where does Lovable fit?",
            a: "Vercel’s FAQ says the result may match another user’s output, be incomplete or contain bugs, and that you decide whether it is fit for commercial use. Review it before you let Publish merge into the production branch. If the question is v0 or Lovable for UI, the comparison is v0-vs-lovable-ui.",
          },
        ],
      },
    },
  },
  {
    slug: "mejores-herramientas-ia-estudiar",
    toolSlugs: ["notebooklm", "chatgpt", "claude", "perplexity"],
    updatedAt: "2026-11-16",
    copy: {
      es: {
        title: "Mejores herramientas de IA para estudiar (2026)",
        excerpt:
          "NotebookLM, ChatGPT, Claude y Perplexity cubren cuatro momentos distintos de estudiar: el temario que ya tienes, la práctica, el documento largo y la búsqueda con citas. Cuál encaja según qué te falta.",
        verdict:
          "Para un temario que ya tienes — PDFs, apuntes, Docs o vídeos — con respuestas citadas al pasaje, guía y audio, NotebookLM. Para practicar (preguntas, explicar con tus palabras, un Project que dura el curso), ChatGPT. Para un PDF o un capítulo largo y unos apuntes reescritos sin relleno, Claude. Para saber qué se ha publicado cuando aún no tienes las fuentes, Perplexity. Cadena habitual: mapa y dos fuentes abiertas en Perplexity (perplexity-investigacion-con-fuentes); lo que te quedas, al cuaderno (notebooklm-primer-briefing; el audio, notebooklm-audio-overview); la práctica, en un Project de ChatGPT (chatgpt-projects-primer-flujo); el capítulo duro, en Claude (claude-analizar-pdf). Cara a cara: notebooklm-vs-chatgpt-projects y notebooklm-vs-perplexity-investigacion.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Temario que ya tienes, con cita al pasaje",
              "Practicar, explicar y seguir el curso",
              "Un capítulo o PDF largo y apuntes reescritos",
              "Encontrar qué se ha publicado, antes del corpus",
            ],
          },
          {
            label: "De dónde sale la respuesta",
            values: [
              "Solo las fuentes del cuaderno",
              "Archivos del hilo o del Project, más lo que el modelo añade",
              "El archivo adjunto y las instrucciones del Project",
              "Una búsqueda en la web, con enlaces",
            ],
          },
          {
            label: "Formato de estudio",
            values: [
              "Briefing, guía, FAQ, mapa y Audio Overview",
              "Preguntas, tablas, simulacros y variantes",
              "Mapa del documento, preguntas con página y reescritura",
              "Resumen con referencias que hay que abrir",
            ],
          },
          {
            label: "Dónde se queda",
            values: [
              "Un cuaderno por tema",
              "Un Project: instrucciones y varios chats",
              "Un Project en claude.ai, con el archivo",
              "Hilos; un Project si el tema dura días",
            ],
          },
          {
            label: "Material de partida",
            values: [
              "PDF, Docs, URL, YouTube público, texto o audio",
              "Apuntes pegados o archivos del Project",
              "Un PDF o un doc largo",
              "Una pregunta con fecha y exclusiones",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Temas mezclados: la cita parece sólida y el pasaje no",
              "Una explicación fluida que no está en tus apuntes",
              "Un resumen que rellena si no pides la página",
              "Copiar el párrafo y citar a Perplexity",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Cuenta de Google; gratuito con límites que pueden cambiar",
              "Gratis + Plus / Team",
              "Gratis + Pro / Team",
              "Gratis con búsquedas Pro limitadas + Pro / equipo",
            ],
          },
        ],
        faq: [
          {
            q: "¿Puedo preparar un examen solo con ChatGPT?",
            a: "Sí, si subes el temario y contrastas cada afirmación con el archivo. Para «solo mis apuntes, y el pasaje», NotebookLM es más directo: notebooklm-vs-chatgpt-projects. El primer contenedor del curso es chatgpt-projects-primer-flujo; si el Project ya dura semanas, chatgpt-projects-organizar-trabajo.",
          },
          {
            q: "¿Claude o NotebookLM para un PDF largo?",
            a: "Claude cuando el trabajo es un documento: mapa por secciones, preguntas con página y reescritura (claude-analizar-pdf, claude-briefing-documento). NotebookLM cuando el examen es un paquete de fuentes y quieres citas, guía o audio (notebooklm-primer-briefing, notebooklm-audio-overview). Si el documento se queda en claude.ai, el contenedor es claude-projects-primer-flujo. Si el curso vive en los dos Projects, el reparto está en claude-projects-vs-chatgpt-projects.",
          },
          {
            q: "¿Perplexity sirve para estudiar o solo para buscar?",
            a: "Sirve para el paso anterior: qué se ha publicado, con citas que abres. No es el cuaderno del temario. El método está en perplexity-investigacion-con-fuentes. Si el tema dura días, agrupa los hilos con perplexity-collections. El reparto con NotebookLM está en notebooklm-vs-perplexity-investigacion. Si dudas entre buscar en Perplexity o dentro del chat de ChatGPT, perplexity-vs-chatgpt-busqueda.",
          },
          {
            q: "¿En qué orden las encadeno?",
            a: "Si faltan fuentes: Perplexity, abres dos enlaces y pasas lo elegido a NotebookLM. Si el temario ya está: cuaderno para el mapa y el audio, ChatGPT para practicar, Claude cuando un capítulo no cabe en una pregunta suelta. Las cuatro tienen entrada gratuita con límites (cuenta de Google en NotebookLM; Plus o Team en ChatGPT; Pro o Team en Claude; Pro o equipo en Perplexity). El plan cambia el cupo, no el reparto. Ninguna hace el examen por ti.",
          },
        ],
      },
      en: {
        title: "Best AI tools for studying (2026)",
        excerpt:
          "NotebookLM, ChatGPT, Claude and Perplexity cover four different moments of studying: the material you already have, practice, a long document and cited search. Which one fits depends on what you are missing.",
        verdict:
          "For a syllabus you already have — PDFs, notes, Docs or videos — with answers cited to the passage, a study guide and audio, NotebookLM. For practice (questions, explaining in your own words, a Project that lasts the course), ChatGPT. For a long PDF or a hard chapter and notes rewritten without filler, Claude. For what has been published when you do not have the sources yet, Perplexity. Usual chain: map and two opened sources in Perplexity (perplexity-investigacion-con-fuentes); what you keep goes into the notebook (notebooklm-primer-briefing; the audio, notebooklm-audio-overview); practice in a ChatGPT Project (chatgpt-projects-primer-flujo); the hard chapter in Claude (claude-analizar-pdf). Head to head: notebooklm-vs-chatgpt-projects and notebooklm-vs-perplexity-investigacion.",
        rows: [
          {
            label: "Best for",
            values: [
              "A syllabus you already have, cited to the passage",
              "Practice, explanations and following the course",
              "A long chapter or PDF and rewritten notes",
              "Finding what was published, before you have a corpus",
            ],
          },
          {
            label: "Where the answer comes from",
            values: [
              "Only the notebook’s sources",
              "Files in the thread or Project, plus what the model adds",
              "The attached file and the Project instructions",
              "A web search, with links",
            ],
          },
          {
            label: "Study output",
            values: [
              "Briefing, guide, FAQ, map and Audio Overview",
              "Questions, tables, drills and variants",
              "Document map, questions with a page and a rewrite",
              "A summary with references you have to open",
            ],
          },
          {
            label: "Where the work stays",
            values: [
              "One notebook per topic",
              "A Project: instructions and several chats",
              "A Project on claude.ai, with the file",
              "Threads; a Project if the topic lasts days",
            ],
          },
          {
            label: "Starting material",
            values: [
              "PDF, Docs, URL, public YouTube, text or audio",
              "Pasted notes or Project files",
              "A long PDF or doc",
              "A question with a date and exclusions",
            ],
          },
          {
            label: "Risk",
            values: [
              "Mixed topics: the citation looks solid and the passage is not",
              "A fluent explanation that is not in your notes",
              "A summary that fills the gap if you do not ask for the page",
              "Copying the paragraph and citing Perplexity",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Google account; free with limits that may change",
              "Free + Plus / Team",
              "Free + Pro / Team",
              "Free with limited Pro searches + Pro / team",
            ],
          },
        ],
        faq: [
          {
            q: "Can I prep for an exam with only ChatGPT?",
            a: "Yes, if you upload the syllabus and cross-check each claim against the file. For «only my notes, and the passage», NotebookLM is more direct: notebooklm-vs-chatgpt-projects. The first container for the course is chatgpt-projects-primer-flujo; if the Project already lasts weeks, chatgpt-projects-organizar-trabajo.",
          },
          {
            q: "Claude or NotebookLM for a long PDF?",
            a: "Claude when the job is one document: a section map, questions with a page and a rewrite (claude-analizar-pdf, claude-briefing-documento). NotebookLM when the exam is a pack of sources and you want citations, a guide or audio (notebooklm-primer-briefing, notebooklm-audio-overview). If the document stays on claude.ai, the container is claude-projects-primer-flujo. If the course lives in both Projects, the split is claude-projects-vs-chatgpt-projects.",
          },
          {
            q: "Is Perplexity for studying or only for search?",
            a: "It is the step before: what was published, with citations you open. It is not the syllabus notebook. The method is perplexity-investigacion-con-fuentes. If the topic lasts days, group the threads with perplexity-collections. The split with NotebookLM is notebooklm-vs-perplexity-investigacion. If you are choosing between searching in Perplexity or inside a ChatGPT thread, perplexity-vs-chatgpt-busqueda.",
          },
          {
            q: "In what order do I chain them?",
            a: "If you are missing sources: Perplexity, open two links and move what you keep into NotebookLM. If the syllabus is already there: the notebook for the map and the audio, ChatGPT to practice, Claude when a chapter does not fit in a single question. All four have a free entry with limits (a Google account on NotebookLM; Plus or Team on ChatGPT; Pro or Team on Claude; Pro or team on Perplexity). The plan changes the quota, not the job split. None of them sits the exam for you.",
          },
        ],
      },
    },
  },
  {
    slug: "mejores-herramientas-ia-automatizar",
    toolSlugs: ["zapier", "make"],
    updatedAt: "2026-11-20",
    copy: {
      es: {
        title: "Mejores herramientas de IA para automatizar (2026)",
        excerpt:
          "Zapier y Make cubren dos sitios distintos de la automatización entre apps: un Zap en línea con un paso de modelo, y un escenario en el lienzo. Cuál encaja según si el flujo es recto o se ramifica.",
        verdict:
          "Para un flujo recto con IA dentro del propio Zap — una fila de Google Sheets, Analyze Text de ChatGPT (OpenAI) y un correo, con Copilot proponiendo el borrador y Publish solo después de leer Data out — Zapier. Para un escenario visual — la hoja Prospects, Watch New Rows y un mensaje en el canal sales-team de Slack, con Run once leído y entonces Activate scenario — Make. Cuando el mismo disparo se ramifica, hay que transformar JSON o el aviso va a dos sitios según un campo, el criterio está en zapier-ai-vs-make: la línea corta se queda en Zapier; el router, los iteradores y la inspección de bundles, en Make. Primeros pasos: zapier-ai-primera-automatizacion y make-primera-automatizacion.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Dos o tres apps en línea (hoja, correo, Slack, CRM) y un paso de modelo en el Zap",
              "Ver el dato en cada módulo y, cuando deje de ser una línea, routers, JSON y listas",
            ],
          },
          {
            label: "Dónde se diseña",
            values: [
              "Editor de Zap: disparador y acciones en lista. Copilot propone; Ask as you build espera tu confirmación en cada paso",
              "Scenario Builder: módulos en el lienzo. Un módulo disparador solo puede ir al principio del escenario",
            ],
          },
          {
            label: "IA en el flujo",
            values: [
              "App ChatGPT (OpenAI) con API key, no la sesión del chat. Analyze Text resume, clasifica y analiza, y no puede ser el primer paso. Copilot está en beta abierta en Free, Professional, Team y Enterprise (ayuda de Zapier del 29 de mayo de 2026; puede cambiar)",
              "Módulos de IA y AI Agents según el catálogo actual de make.com. La guía del primer escenario no lleva modelo: Watch New Rows y Slack",
            ],
          },
          {
            label: "Primer flujo",
            values: [
              "zapier-ai-primera-automatizacion (25 min): fila, Analyze Text y Gmail. Publish solo tras leer Data out",
              "make-primera-automatizacion (30 min): Prospects, Watch New Rows y Slack. Activate scenario solo tras leer las burbujas",
            ],
          },
          {
            label: "Cómo se cuenta el uso",
            values: [
              "Tareas por acción exitosa. Un Zap de varios pasos puede consumir varias tareas por disparo. Cifras en zapier.com/pricing",
              "Operaciones por módulo. La ayuda cuenta la comprobación de Watch New Rows como 1 operación por chequeo, salgan las filas que salgan. Cifras en make.com/pricing",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "Publicar el borrador de Copilot sin una fila real: el campo mapeado puede llegar vacío a OpenAI. El coste sube con las tareas",
              "Activar el horario de la guía (Every 15 minutes) sin haber leído la burbuja: el disparador sigue comprobando la hoja aunque no haya filas nuevas",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Plan gratuito con límites de tareas y Zaps. La acción ChatGPT (OpenAI) pide API key de OpenAI con facturación prepago; un plan de pago de ChatGPT no la sustituye",
              "La guía dice que la cuenta de Make, la de Slack y la de Google se pueden crear gratis. Plan gratuito con cupo de operaciones; nombres de plan y créditos de IA, en make.com/pricing",
            ],
          },
        ],
        faq: [
          {
            q: "¿Por cuál empiezo?",
            a: "Si el encargo cabe en una frase — hoja, columna y un solo destino con Analyze Text — zapier-ai-primera-automatizacion. Si es la hoja Prospects avisando al canal sales-team, make-primera-automatizacion. Si la frase ya dice «si el campo vale X haz A y si no haz B», abre zapier-ai-vs-make antes de construir.",
          },
          {
            q: "¿La IA monta el flujo sola?",
            a: "No. En Zapier, Copilot rellena lo que puede y anota en la barra lateral lo que no puede hacer; publicas después de un Test trigger con una fila real y de leer Data out. En Make el escenario nace inactivo: Run once y las burbujas van antes de Activate scenario. La ficha de Make lo dice claro: la IA no diseña sola un escenario listo para producción.",
          },
          {
            q: "¿Cuál es más barato?",
            a: "Las fichas no fijan una cifra. Zapier mide tareas por acción exitosa; Make mide operaciones por módulo ejecutado, y un router puede multiplicarlas en un solo disparo. Dibuja el flujo y lee zapier.com/pricing y make.com/pricing. La acción ChatGPT (OpenAI) suma el coste de la API de OpenAI: la ayuda de Zapier (1 de octubre de 2026) dice que no hace falta un plan de pago de ChatGPT, y que GPT-4, incluido GPT-4o, pide un pago de 5 USD o más en esa cuenta de OpenAI.",
          },
          {
            q: "¿Sustituyen a un chat o a un agente?",
            a: "No. Los dos tutoriales son flujos paralelos: un Zap corto con Analyze Text (zapier-ai-primera-automatizacion) o el escenario Prospects en el lienzo (make-primera-automatizacion). Zapier mueve datos entre apps; no sustituye a Notion AI ni a Hermes o Grok Bot. Make es esa misma capa entre apps, en un lienzo, no un chat. Si el encargo es un agente de soporte en la web, la ficha de Zapier apunta a Chatbase. Migrar desde Make no tiene botón mágico: se rehacen los disparadores equivalentes y se prueba con datos de staging.",
          },
        ],
      },
      en: {
        title: "Best AI tools for automation (2026)",
        excerpt:
          "Zapier and Make cover two different spots in app-to-app automation: a straight Zap with a model step, and a scenario on a canvas. Which one fits depends on whether the flow is a straight line or it branches.",
        verdict:
          "For a straight flow with AI inside the Zap itself — a Google Sheets row, ChatGPT (OpenAI) Analyze Text and an email, with Copilot drafting and Publish only after you read Data out — Zapier. For a visual scenario — the Prospects sheet, Watch New Rows and a message in the Slack sales-team channel, with Run once read and only then Activate scenario — Make. When the same trigger branches, you have to transform JSON or the notice lands in two places depending on a field, the criterion is zapier-ai-vs-make: the short line stays on Zapier; routers, iterators and bundle inspection stay on Make. First steps: zapier-ai-primera-automatizacion and make-primera-automatizacion.",
        rows: [
          {
            label: "Best for",
            values: [
              "Two or three apps in a line (sheet, email, Slack, CRM) and a model step on the Zap",
              "See the payload at each module and, once it stops being a line, routers, JSON and lists",
            ],
          },
          {
            label: "Where you design it",
            values: [
              "Zap editor: trigger and actions in a list. Copilot drafts; Ask as you build waits for your confirmation on each step",
              "Scenario Builder: modules on the canvas. A trigger module can only sit at the beginning of the scenario",
            ],
          },
          {
            label: "AI in the flow",
            values: [
              "ChatGPT (OpenAI) app with an API key, not the chat session. Analyze Text summarizes, classifies and analyzes, and cannot be the first step. Copilot is an open beta on Free, Professional, Team and Enterprise (Zapier help, 29 May 2026; it may change)",
              "AI modules and AI Agents per the current make.com catalog. The first-scenario guide has no model step: Watch New Rows and Slack",
            ],
          },
          {
            label: "First flow",
            values: [
              "zapier-ai-primera-automatizacion (25 min): a row, Analyze Text and Gmail. Publish only after you read Data out",
              "make-primera-automatizacion (30 min): Prospects, Watch New Rows and Slack. Activate scenario only after you read the bubbles",
            ],
          },
          {
            label: "How usage is counted",
            values: [
              "Tasks per successful action. A multi-step Zap can consume several tasks per trigger. Figures on zapier.com/pricing",
              "Operations per module. The help counts a Watch New Rows check as 1 operation per check, however many rows come back. Figures on make.com/pricing",
            ],
          },
          {
            label: "Risk",
            values: [
              "Publishing Copilot’s draft without a real row: the mapped field can arrive empty at OpenAI. Cost rises with tasks",
              "Turning on the guide’s schedule (Every 15 minutes) before you have read the bubble: the trigger keeps checking the sheet even when there are no new rows",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Free plan with limits on tasks and Zaps. The ChatGPT (OpenAI) action needs an OpenAI API key with prepaid billing; a paid ChatGPT plan does not replace it",
              "The guide says the Make, Slack and Google accounts are free to create. Free plan with an operations allowance; plan names and AI credits on make.com/pricing",
            ],
          },
        ],
        faq: [
          {
            q: "Which one do I start with?",
            a: "If the job fits in one sentence — sheet, column and a single destination with Analyze Text — zapier-ai-primera-automatizacion. If it is the Prospects sheet notifying the sales-team channel, make-primera-automatizacion. If the sentence already says «if the field is X do A, otherwise do B», open zapier-ai-vs-make before you build.",
          },
          {
            q: "Does the AI build the flow on its own?",
            a: "No. On Zapier, Copilot fills in what it can and notes in the sidebar what it cannot do; you publish after a Test trigger on a real row and after reading Data out. On Make a new scenario starts inactive: Run once and the bubbles come before Activate scenario. The Make profile says it plainly: AI does not design a production-ready scenario on its own.",
          },
          {
            q: "Which one is cheaper?",
            a: "The profiles do not fix a number. Zapier counts tasks per successful action; Make counts operations per module run, and a router can multiply them on a single trigger. Sketch the flow and read zapier.com/pricing and make.com/pricing. The ChatGPT (OpenAI) action adds OpenAI API cost: Zapier’s help (1 October 2026) says a paid ChatGPT plan is not required, and that GPT-4 models, including GPT-4o, require a payment of 5 USD or more on that OpenAI account.",
          },
          {
            q: "Do they replace a chat or an agent?",
            a: "No. The two tutorials are parallel flows: a short Zap with Analyze Text (zapier-ai-primera-automatizacion) or the Prospects scenario on the canvas (make-primera-automatizacion). Zapier moves data between apps; it does not replace Notion AI, or Hermes or Grok Bot. Make is that same app-to-app layer, on a canvas, not a chat. If the job is a support agent on the site, the Zapier profile points to Chatbase. Migrating from Make has no magic button: rewrite the equivalent triggers and test with staging data.",
          },
        ],
      },
    },
  },
  {
    slug: "midjourney-vs-leonardo",
    toolSlugs: ["midjourney", "leonardo"],
    updatedAt: "2026-11-25",
    copy: {
      es: {
        title: "Midjourney vs Leonardo para imágenes (2026)",
        excerpt:
          "Midjourney y Leonardo cubren dos sitios distintos del still: un grid dirigido con parámetros y Style Reference, y una sesión web con menú de modelos, tokens y upscale. Cuál encaja según si ya pagas una suscripción o empiezas por un still exportable.",
        verdict:
          "Para un still dirigido en serie — prompt de plano, --ar, stylize y una Style Reference, con un grid de cuatro y una sola variable por ronda — Midjourney. Hace falta suscripción: midjourney.com/pricing no lista un plan gratuito. El método está en midjourney-prompts-que-funcionan. Para el primer still en la web, o para probar el menú de modelos de Leonardo y upscalear solo el keeper, Leonardo. En el plan Free la guía How to Generate Images limita la generación a Auto Image o Auto Video, con 150 tokens al día que no se acumulan, y el modo privado es de pago. El flujo está en leonardo-primer-flujo. Si el boceto sale en Leonardo y el look final pide una referencia de estilo repetible, el tutorial de Leonardo ya deja ese paso: el keeper pasa a Midjourney. Si el JPG tiene que llevar el titular legible, esta página no lo decide: ideogram-vs-midjourney-tipografia.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Una serie de stills con el mismo look (moodboard, concept, producto) cuando ya describes plano, luz y formato",
              "Un still exportable en una sesión web: modelo, formato y upscale del keeper en la misma cuenta",
            ],
          },
          {
            label: "Dónde se genera",
            values: [
              "Web (midjourney.com) y Discord, con la misma suscripción. La guía Web vs Discord: en la web el Editor junta recorte, pan, relación de aspecto y Vary Region; en Discord los parámetros van al final del prompt",
              "Web en leonardo.ai. La guía How to Generate Images: prompt en la home, o Image bajo la barra o en la barra lateral. El resultado queda en el feed y en Library",
            ],
          },
          {
            label: "Cómo se dirige el still",
            values: [
              "--ar (por defecto 1:1; guía Aspect Ratio), --stylize o --s de 0 a 1000 (por defecto 100; guía Stylize) y Style Reference en la barra Imagine o --sref en Discord (guía Style Reference, versiones 6 en adelante). La guía Prompt Basics pide frases cortas: sujeto, medio, entorno, luz y encuadre",
              "Menú de modelos, modo Fast o Ultra, relación de aspecto y tamaño, y número de imágenes (guía How to Generate Images). En el plan Free, solo Auto Image o Auto Video. El coste en tokens sale en el botón Generate antes de lanzar. La home también deja subir imágenes de referencia",
            ],
          },
          {
            label: "Primer flujo",
            values: [
              "midjourney-prompts-que-funcionan (22 min): frase de plano, --ar, un grid y una sola variable (luz o cámara)",
              "leonardo-primer-flujo (16 min): formato, modelo, prompt de plano, lote, un eje, upscale del keeper y descarga desde Library",
            ],
          },
          {
            label: "Cómo se cuenta el uso",
            values: [
              "Horas Fast de GPU al mes: 3,3 en Basic, 15 en Standard, 30 en Pro y 60 en Mega (midjourney.com/pricing y la guía Comparing Midjourney Plans). No pasan al mes siguiente. Un job de imagen suele producir cuatro imágenes; la FAQ de precios dice que un job típico gasta unos 45 segundos de tiempo Fast, y que upscales, vídeo y otros ajustes gastan más. Esas cuentas están basadas en V8.2 y pueden cambiar. Relax (imágenes sin gastar Fast, con cola) entra en Standard, Pro y Mega, no en Basic",
              "Tokens. El plan Free da 150 al día y no se acumulan (leonardo.ai/pricing y la guía How to Generate Images). En pago el cupo es mensual. Premium y Ultimate añaden generación relajada de imagen, sin tokens extra, solo en modelos de una lista (incluye Lucid Origin y Lucid Realism) y solo cuando el saldo llega a cero. La lista completa, y los modelos de terceros que quedan fuera, está en leonardo.ai/pricing. Cifras de planes, en esa misma página",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "En Basic, sin Relax, las horas Fast se acaban y hay que recargar, subir de plan o esperar al mes. Las creaciones son públicas por defecto; Stealth está en Pro y Mega (FAQ de precios). Un prompt corto deja que el estilo por defecto rellene huecos: la guía Prompt Basics lo dice (menos detalle, más variedad, menos control)",
              "En Free el resultado puede ir al feed público (el modo privado es de pago) y los derechos no son los del plan de pago (FAQ de leonardo.ai/pricing). Pro Upscaler es de planes de pago (guía del 25 de agosto de 2026) y el coste en tokens depende del tipo, el multiplicador y Fix AI Image Artifacts: esa guía da un rango de 73 a 1.211 tokens. Upscalear el grid entero antes de elegir dirección quema ese cupo; leonardo-primer-flujo upscalea solo el keeper",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Suscripción. Basic es el de entrada en la guía Comparing Midjourney Plans. midjourney.com/pricing no lista un plan gratuito. Esa guía marca General Commercial Terms en los cuatro planes y dice que una empresa con más de 1.000.000 USD de ingresos brutos al año tiene que estar en Pro o Mega. El detalle está en los Terms of Service",
              "Plan Free a 0 USD en leonardo.ai/pricing, con 150 tokens al día. Essential, Premium y Ultimate cambian el cupo mensual, el modo privado y el acceso a Pro Upscaler; las cifras están en esa página. En la FAQ, quien paga conserva la propiedad; en Free, Leonardo se reserva derechos de uso y concede una licencia no exclusiva y libre de regalías para uso comercial. Lee los términos antes de un cliente",
            ],
          },
        ],
        faq: [
          {
            q: "¿Por cuál empiezo?",
            a: "Si ya pagas Midjourney y el encargo es una serie dirigida, midjourney-prompts-que-funcionan. Si aún no tienes suscripción, o quieres un still en leonardo.ai eligiendo modelo y upscale en la misma sesión, leonardo-primer-flujo. Si la frase es «el mismo look en ocho stills con una imagen de referencia», la herramienta documentada es Style Reference de Midjourney. Si es «un still exportable esta tarde, desde cero», la entrada documentada es el cupo diario de Leonardo.",
          },
          {
            q: "¿Cuál es más barato?",
            a: "Esta página no fija un ganador. Midjourney cobra tiempo Fast de GPU en una suscripción; Leonardo cobra tokens y tiene un cupo diario gratis. Un still en el plan Free de Leonardo no trae el mismo menú de modelos, ni el modo privado, ni Pro Upscaler, ni los mismos derechos que un plan de pago. Dibuja el encargo (cuántos grids, si hay upscale, si hace falta que no salga en el feed) y lee midjourney.com/pricing y leonardo.ai/pricing.",
          },
          {
            q: "¿Puedo usarlas en un anuncio de cliente?",
            a: "Depende del plan, y esta página no sustituye los términos. En Midjourney, la guía Comparing Midjourney Plans asigna General Commercial Terms a Basic, Standard, Pro y Mega, y exige Pro o Mega si la empresa supera 1.000.000 USD de ingresos brutos al año; la FAQ de precios dice que eres dueño de las imágenes, con excepciones en los Terms of Service. En Leonardo, la FAQ de leonardo.ai/pricing distingue: en pago conservas la propiedad y el copyright; en Free, Leonardo se reserva derechos de uso, reproducción, modificación y distribución, y te da una licencia no exclusiva y libre de regalías para uso comercial. En Midjourney lo generado es público salvo Stealth (Pro y Mega); en Leonardo el modo privado es de pago.",
          },
          {
            q: "¿Uno sustituye al otro?",
            a: "No para el mismo paso. midjourney-prompts-que-funcionan es el grid con --ar, stylize y una variable. leonardo-primer-flujo es formato, modelo, lote y upscale del keeper. Si el look final pide una Style Reference, el tutorial de Leonardo deja pasar el keeper a Midjourney. Si el titular tiene que leerse dentro del JPG, esta comparativa no elige: ideogram-vs-midjourney-tipografia.",
          },
        ],
      },
      en: {
        title: "Midjourney vs Leonardo for images (2026)",
        excerpt:
          "Midjourney and Leonardo cover two different spots for a still: a directed grid with parameters and a Style Reference, and a web session with a model menu, tokens and upscale. Which one fits depends on whether you already pay for a subscription or you are starting from an exportable still.",
        verdict:
          "For a directed still in a series — a shot prompt, --ar, stylize and a Style Reference, with a four-image grid and one variable per round — Midjourney. A subscription is required: midjourney.com/pricing does not list a free plan. The method is midjourney-prompts-que-funcionan. For a first still on the web, or to try Leonardo’s model menu and upscale only the keeper, Leonardo. On the Free plan the How to Generate Images guide limits generation to Auto Image or Auto Video, with 150 tokens a day that do not roll over, and private mode is paid. The flow is leonardo-primer-flujo. If the sketch comes out of Leonardo and the final look needs a repeatable style reference, the Leonardo tutorial already leaves that step: the keeper moves to Midjourney. If the JPG has to carry a readable headline, this page does not decide it: ideogram-vs-midjourney-tipografia.",
        rows: [
          {
            label: "Best for",
            values: [
              "A series of stills with the same look (moodboard, concept, product) when you already describe shot, light and format",
              "An exportable still in one web session: model, format and an upscale of the keeper in the same account",
            ],
          },
          {
            label: "Where you generate",
            values: [
              "Web (midjourney.com) and Discord, on the same subscription. The Web vs Discord guide: on the web the Editor combines crop, pan, aspect ratio and Vary Region; on Discord the parameters go at the end of the prompt",
              "Web at leonardo.ai. The How to Generate Images guide: a prompt on the home page, or Image under the bar or in the sidebar. The result lands in the feed and in Library",
            ],
          },
          {
            label: "How you steer the still",
            values: [
              "--ar (default 1:1; Aspect Ratio guide), --stylize or --s from 0 to 1000 (default 100; Stylize guide) and a Style Reference in the Imagine bar or --sref on Discord (Style Reference guide, version 6 and later). The Prompt Basics guide asks for short phrases: subject, medium, environment, light and framing",
              "Model menu, Fast or Ultra mode, aspect ratio and size, and number of images (How to Generate Images guide). On the Free plan, Auto Image or Auto Video only. The token cost is shown on the Generate button before you run. The home page also lets you upload reference images",
            ],
          },
          {
            label: "First flow",
            values: [
              "midjourney-prompts-que-funcionan (22 min): a shot sentence, --ar, one grid and a single variable (light or camera)",
              "leonardo-primer-flujo (16 min): format, model, shot prompt, batch, one axis, upscale the keeper and download from Library",
            ],
          },
          {
            label: "How usage is counted",
            values: [
              "Fast GPU hours per month: 3.3 on Basic, 15 on Standard, 30 on Pro and 60 on Mega (midjourney.com/pricing and the Comparing Midjourney Plans guide). They do not roll over. An image job usually produces four images; the pricing FAQ says a typical job uses about 45 seconds of Fast time, and that upscales, video and other settings use more. Those counts are based on V8.2 and may change. Relax (images without spending Fast time, with a queue) is on Standard, Pro and Mega, not on Basic",
              "Tokens. The Free plan gives 150 a day and they do not roll over (leonardo.ai/pricing and the How to Generate Images guide). On a paid plan the allowance is monthly. Premium and Ultimate add relaxed image generation, with no extra tokens, only on models from a list (including Lucid Origin and Lucid Realism) and only after the balance hits zero. The full list, and the third-party models left out, is on leonardo.ai/pricing. Plan figures are on that same page",
            ],
          },
          {
            label: "Risk",
            values: [
              "On Basic, with no Relax, Fast hours run out and you top up, upgrade or wait for the month. Creations are public by default; Stealth is on Pro and Mega (pricing FAQ). A short prompt lets the default style fill the gaps: the Prompt Basics guide says so (less detail, more variety, less control)",
              "On Free the result can land on the public feed (private mode is paid) and the rights are not the paid plan’s (leonardo.ai/pricing FAQ). Pro Upscaler is on paid plans (guide of 25 August 2026) and the token cost depends on type, multiplier and Fix AI Image Artifacts: that guide gives a range of 73 to 1,211 tokens. Upscaling the whole grid before you pick a direction burns that allowance; leonardo-primer-flujo upscales only the keeper",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "A subscription. Basic is the entry tier in the Comparing Midjourney Plans guide. midjourney.com/pricing does not list a free plan. That guide marks General Commercial Terms on all four plans and says a company making more than 1,000,000 USD in gross revenue per year must be on Pro or Mega. The detail is in the Terms of Service",
              "A Free plan at 0 USD on leonardo.ai/pricing, with 150 tokens a day. Essential, Premium and Ultimate change the monthly allowance, private mode and access to Pro Upscaler; the figures are on that page. In the FAQ, a paying subscriber keeps ownership; on Free, Leonardo reserves usage rights and grants a non-exclusive, royalty-free licence for commercial use. Read the terms before a client job",
            ],
          },
        ],
        faq: [
          {
            q: "Which one do I start with?",
            a: "If you already pay for Midjourney and the job is a directed series, midjourney-prompts-que-funcionan. If you do not have a subscription yet, or you want a still on leonardo.ai with a model choice and an upscale in the same session, leonardo-primer-flujo. If the sentence is «the same look across eight stills with a reference image», the documented tool is Midjourney’s Style Reference. If it is «an exportable still this afternoon, from zero», the documented entry is Leonardo’s daily allowance.",
          },
          {
            q: "Which one is cheaper?",
            a: "This page does not pick a winner. Midjourney charges Fast GPU time on a subscription; Leonardo charges tokens and has a free daily allowance. A still on Leonardo’s Free plan does not bring the same model menu, private mode, Pro Upscaler or the same rights as a paid plan. Sketch the job (how many grids, whether you upscale, whether it must stay off the public feed) and read midjourney.com/pricing and leonardo.ai/pricing.",
          },
          {
            q: "Can I use them in a client ad?",
            a: "It depends on the plan, and this page does not replace the terms. On Midjourney, the Comparing Midjourney Plans guide assigns General Commercial Terms to Basic, Standard, Pro and Mega, and requires Pro or Mega if the company is over 1,000,000 USD in gross revenue per year; the pricing FAQ says you own the images, with exceptions in the Terms of Service. On Leonardo, the leonardo.ai/pricing FAQ draws the line: on a paid plan you keep ownership and copyright; on Free, Leonardo reserves rights to use, reproduce, modify and distribute, and grants you a non-exclusive, royalty-free licence for commercial use. On Midjourney, generations are public unless Stealth is on (Pro and Mega); on Leonardo, private mode is paid.",
          },
          {
            q: "Does one replace the other?",
            a: "Not for the same step. midjourney-prompts-que-funcionan is the grid with --ar, stylize and one variable. leonardo-primer-flujo is format, model, batch and an upscale of the keeper. If the final look needs a Style Reference, the Leonardo tutorial leaves the keeper to move to Midjourney. If the headline has to be readable inside the JPG, this comparison does not choose: ideogram-vs-midjourney-tipografia.",
          },
        ],
      },
    },
  },
  {
    slug: "kling-vs-runway-clip",
    toolSlugs: ["kling", "runway"],
    updatedAt: "2026-12-02",
    copy: {
      es: {
        title: "Kling vs Runway para un clip (2026)",
        excerpt:
          "Los dos animan un still que ya existe. Kling documenta sujeto + movimiento y un modo más rápido para la primera salida. Runway documenta la prueba en Gen-4 Turbo, a 5 créditos por segundo, antes de subir de modelo.",
        verdict:
          "Para el primer clip cuando quieres contar el coste antes de generar — una acción, una cámara, 5 segundos — Runway. La guía Creating with Gen-4 Video (Runway la marca como generación anterior y apunta a Gen-4.5) recomienda probar en Turbo: 5 créditos por segundo, 25 créditos en 5 segundos. El texto describe el movimiento, porque el encuadre ya está en la imagen. El flujo está en runway-primer-clip. Pasa a Gen-4 (12 créditos por segundo) o a Gen-4.5 (12 créditos por segundo, plan Standard o superior) solo cuando ese gesto ya se lee. Para el primer clip cuando el still es la escena y diriges al sujeto con la fórmula publicada — sujeto + movimiento — Kling. La guía Image-to-Video (24 de noviembre de 2025) dice que la escena ya está en la foto y que Standard Mode saca el vídeo más rápido que Professional Mode. El flujo está en kling-primer-clip: unos 5 segundos y dos o tres tomas en el modo más rápido. La guía de Kling 4.0 mantiene ese camino en Keyframes (primer fotograma), con duración de 3 a 30 segundos y 10 por defecto; el tutorial acorta la primera prueba a propósito. Si el JPG aún no existe, midjourney-prompts-que-funcionan. Ninguno de los dos monta el spot.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Un clip desde un still en el que el prompt nombra al sujeto y su movimiento. La guía Image-to-Video lo deja así: la escena ya está en la foto",
              "Una prueba con el coste escrito: Gen-4 Turbo, 5 segundos, una acción y una cámara. La guía de Gen-4 pide que el texto hable del movimiento",
            ],
          },
          {
            label: "Dónde se genera",
            values: [
              "Web en klingai.com. La ficha del catálogo lista también iOS y Android. En Kling 4.0 hay dos entradas que no se combinan en la misma generación: Omni Reference (por defecto) y Keyframes",
              "Web en runwayml.com, en Generate Video, con el still como primer fotograma. La guía de Gen-4 lista Web e iOS App. La guía de Gen-4.5 lista Web",
            ],
          },
          {
            label: "Cómo se dirige el clip",
            values: [
              "Fórmula de la guía Image-to-Video: sujeto + movimiento y, si hace falta, fondo + movimiento. Frases simples y un movimiento que quepa en la foto. Si el texto se aleja mucho de la imagen, la guía avisa de un corte de cámara. En Keyframes de Kling 4.0 el primer fotograma se escribe así: la imagen es el primer fotograma y el texto dice lo que pasa después",
              "La guía de Gen-4: el prompt va casi entero al movimiento, porque sujeto, composición, color, luz y estilo ya están en la imagen. runway-primer-clip lo concreta en una acción y una cámara. En imagen-a-vídeo, la guía de Gen-4.5 pide el movimiento de la escena",
            ],
          },
          {
            label: "Primer flujo",
            values: [
              "kling-primer-clip (15 min): still que ya funciona, imagen-a-vídeo, sujeto + movimiento, unos 5 s, 2–3 tomas en el modo más rápido y descarga del keeper",
              "runway-primer-clip (15 min): Generate Video, Gen-4 Turbo, una acción y una cámara, 5 s, 2–3 tomas y export del keeper. Gen-4.5 queda para cuando el gesto ya funciona en Turbo",
            ],
          },
          {
            label: "Duración y modo de prueba",
            values: [
              "La guía Image-to-Video documenta 5 s o 10 s, Standard Mode (salida más rápida) y Professional Mode (calidad visual mayor), y relaciones 16:9, 9:16 y 1:1. Kling 4.0 Keyframes documenta 3–30 s en pasos de 1 s, por defecto 10 s, y 720p, 1080p o 4K. kling-primer-clip se queda en unos 5 s y deja fuera del intento 1 el multi-shot, el audio nativo y las referencias de elemento. En la sección de vídeo largo de la guía de Kling 4.0, el multi-shot viene activado por defecto en una generación de 3 a 30 s",
              "Gen-4 y Gen-4 Turbo: 5 s o 10 s. La guía dice que una acción simple cabe en 5 s y que varios movimientos se benefician de 10 s. Turbo: 5 créditos por segundo (5 s = 25 créditos; 10 s = 50). Gen-4: 12 créditos por segundo (5 s = 60; 10 s = 120). Recomiendan probar en Turbo y pasar a Gen-4 si hace falta. Gen-4 exige imagen de entrada. Gen-4.5: de 2 a 10 s, 12 créditos por segundo, salida a 720p",
            ],
          },
          {
            label: "Cómo se cuenta el uso",
            values: [
              "Créditos o generaciones, según la política vigente del sitio. La ficha avisa de que el cupo, la marca de agua y la resolución del acceso gratuito cambian. La guía Image-to-Video no publica cuántos créditos gasta un clip de 5 s. Las cifras de plan están en klingai.com/membership/membership-plan",
              "Créditos del producto, separados de los créditos de la API (guía How do credits work). Free: 125 créditos de un solo depósito, no caducan. Standard: 625 al mes. Pro y Unlimited: 2.250. Max: 9.500. Team: 6.900 por asiento, compartidos. En Standard, Pro y Unlimited los créditos del mes caducan en la fecha de facturación. Un clip de 5 s en Gen-4 Turbo son 25 créditos: 125 ÷ 25 = 5 tomas de ese tipo si no gastas el saldo en otra generación. Gen-4.5 a 5 s son 60 créditos",
            ],
          },
          {
            label: "Riesgo",
            values: [
              "La guía Image-to-Video dice que la física compleja (un bote, un lanzamiento alto) sigue siendo difícil, y que un prompt muy lejos de la foto puede forzar un corte. La ficha añade manos, texto en pantalla y acciones imposibles. Subir de modo o de duración con un gesto que no se lee en la prueba corta gasta el cupo en el mismo fallo",
              "Abrir Gen-4.5 o pedir 10 s antes de que el gesto se lea. Gen-4.5 no está en el plan Free: pide Standard o superior y va a 12 créditos por segundo. La ficha: manos, texto y física fina siguen fallando. En Free no se pueden comprar créditos extra",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Acceso gratuito con créditos o generaciones diarias, según la ficha. Los planes de pago suelen quitar la marca de agua y ampliar duración o calidad. Revisa klingai.com/membership/membership-plan antes de prometer un entregable. No hay URL de afiliado de Kling en el catálogo: el enlace de la ficha es la oficial",
              "Plan Free con el depósito de 125 créditos. La prueba documentada es Gen-4 Turbo a 5 s (25 créditos). Gen-4.5 exige Standard o superior. La guía de créditos nombra después Standard, Pro, Unlimited, Max y Team",
            ],
          },
        ],
        faq: [
          {
            q: "¿Por cuál empiezo?",
            a: "Si el still ya está y quieres una primera toma con el coste escrito — 25 créditos en Gen-4 Turbo, 5 segundos, una acción y una cámara — runway-primer-clip. Si quieres la fórmula sujeto + movimiento de la guía Image-to-Video, o abres Kling en el móvil, kling-primer-clip. Si aún no hay JPG, midjourney-prompts-que-funcionan. Si ya tienes créditos en una de las dos, la ficha de Kling deja probar el gesto ahí.",
          },
          {
            q: "¿Cuál es más barato?",
            a: "Esta página no elige un ganador de precio. Runway publica créditos por segundo: Turbo a 5, Gen-4 y Gen-4.5 a 12, y un depósito Free de 125. Kling no publica, en la guía Image-to-Video, cuántos créditos gasta un clip de 5 s. El cupo gratuito y lo que incluye cada plan están en klingai.com/membership/membership-plan. Dibuja duración, modo y si el clip puede llevar marca de agua, y lee esa página junto a la guía How do credits work de Runway.",
          },
          {
            q: "¿Empiezo en texto-a-vídeo?",
            a: "No para el primer clip útil. La guía Image-to-Video de Kling dice que la escena ya está en la foto y que el texto va al sujeto y al movimiento. La guía de Gen-4 dice lo mismo del encuadre: el prompt describe el movimiento. kling-primer-clip y runway-primer-clip empiezan subiendo el still. Texto-a-vídeo existe en las dos; en Kling 4.0 también entra por Omni Reference.",
          },
          {
            q: "¿Uno sustituye al otro?",
            a: "No en el mismo primer paso, y ninguno sustituye un editor. kling-primer-clip es sujeto + movimiento y una prueba corta. runway-primer-clip es Gen-4 Turbo, una acción y una cámara. El mismo JPG en las dos es la prueba que deja kling-primer-clip para ver qué gesto se lee, no una nota de calidad. El montaje, el color y la locución van fuera. Si la duda es still contra clip, midjourney-vs-runway. Para el reparto still, motion y voz, mejores-herramientas-ia-video: ahí el motion documentado es Runway.",
          },
        ],
      },
      en: {
        title: "Kling vs Runway for a clip (2026)",
        excerpt:
          "Both animate a still that already exists. Kling documents subject + movement and a faster mode for the first output. Runway documents the test on Gen-4 Turbo, at 5 credits per second, before you step up a model.",
        verdict:
          "For a first clip when you want the cost counted before you generate — one action, one camera, 5 seconds — Runway. The Creating with Gen-4 Video guide (Runway marks it as an older generation and points to Gen-4.5) recommends testing in Turbo: 5 credits per second, 25 credits for 5 seconds. The text describes motion, because the frame is already in the image. The flow is runway-primer-clip. Move to Gen-4 (12 credits per second) or Gen-4.5 (12 credits per second, Standard plan or higher) only once that gesture already reads. For a first clip when the still is the scene and you direct the subject with the published formula — subject + movement — Kling. The Image-to-Video guide (24 November 2025) says the scene is already in the photo and that Standard Mode outputs video faster than Professional Mode. The flow is kling-primer-clip: about 5 seconds and two or three takes in the faster mode. The Kling 4.0 guide keeps that path in Keyframes (first frame), with a duration of 3 to 30 seconds and a default of 10; the tutorial shortens the first test on purpose. If the JPG does not exist yet, midjourney-prompts-que-funcionan. Neither one edits the spot.",
        rows: [
          {
            label: "Best for",
            values: [
              "A clip from a still where the prompt names the subject and its movement. The Image-to-Video guide puts it that way: the scene is already in the photo",
              "A test with the cost written down: Gen-4 Turbo, 5 seconds, one action and one camera. The Gen-4 guide asks the text to talk about motion",
            ],
          },
          {
            label: "Where you generate",
            values: [
              "Web at klingai.com. The catalog card also lists iOS and Android. Kling 4.0 has two entries that do not combine in the same generation: Omni Reference (the default) and Keyframes",
              "Web at runwayml.com, in Generate Video, with the still as the first frame. The Gen-4 guide lists Web and the iOS App. The Gen-4.5 guide lists Web",
            ],
          },
          {
            label: "How you steer the clip",
            values: [
              "Formula from the Image-to-Video guide: subject + movement and, if needed, background + movement. Simple sentences and a movement that fits the photo. If the text strays far from the image, the guide warns of a camera cut. In Kling 4.0 Keyframes the first frame is written like this: the image is the first frame and the text says what happens next",
              "The Gen-4 guide: the prompt is almost entirely motion, because subject, composition, color, light and style are already in the image. runway-primer-clip makes that one action and one camera. For image-to-video, the Gen-4.5 guide asks for the motion of the scene",
            ],
          },
          {
            label: "First flow",
            values: [
              "kling-primer-clip (15 min): a still that already works, image-to-video, subject + movement, about 5 s, 2–3 takes in the faster mode and a download of the keeper",
              "runway-primer-clip (15 min): Generate Video, Gen-4 Turbo, one action and one camera, 5 s, 2–3 takes and an export of the keeper. Gen-4.5 waits until the gesture already works in Turbo",
            ],
          },
          {
            label: "Duration and test mode",
            values: [
              "The Image-to-Video guide documents 5 s or 10 s, Standard Mode (faster output) and Professional Mode (higher visual quality), and ratios 16:9, 9:16 and 1:1. Kling 4.0 Keyframes documents 3–30 s in 1 s steps, default 10 s, and 720p, 1080p or 4K. kling-primer-clip stays near 5 s and leaves multi-shot, native audio and element references off attempt 1. In the long-form section of the Kling 4.0 guide, multi-shot is on by default for a 3 to 30 s generation",
              "Gen-4 and Gen-4 Turbo: 5 s or 10 s. The guide says a simple action fits in 5 s and that several movements benefit from 10 s. Turbo: 5 credits per second (5 s = 25 credits; 10 s = 50). Gen-4: 12 credits per second (5 s = 60; 10 s = 120). They recommend testing in Turbo and moving to Gen-4 if you need to. Gen-4 requires an input image. Gen-4.5: 2 to 10 s, 12 credits per second, 720p output",
            ],
          },
          {
            label: "How usage is counted",
            values: [
              "Credits or generations, under the site’s current policy. The card warns that the free allowance, watermark and resolution can change. The Image-to-Video guide does not publish how many credits a 5 s clip spends. Plan figures are on klingai.com/membership/membership-plan",
              "Product credits, separate from API credits (How do credits work). Free: a one-time deposit of 125 credits that does not expire. Standard: 625 a month. Pro and Unlimited: 2,250. Max: 9,500. Team: 6,900 per seat, shared. On Standard, Pro and Unlimited the month’s credits expire on the billing date. A 5 s Gen-4 Turbo clip is 25 credits: 125 ÷ 25 = 5 takes of that kind if you do not spend the balance on another generation. Gen-4.5 at 5 s is 60 credits",
            ],
          },
          {
            label: "Risk",
            values: [
              "The Image-to-Video guide says complex physics (a bounce, a high throw) is still hard, and that a prompt far from the photo can force a cut. The card adds hands, on-screen type and impossible actions. Stepping up mode or duration on a gesture that does not read in the short test spends the allowance on the same failure",
              "Opening Gen-4.5 or asking for 10 s before the gesture reads. Gen-4.5 is not on the Free plan: it requires Standard or higher and costs 12 credits per second. The card: hands, type and fine physics still fail. On Free you cannot buy extra credits",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Free access with credits or daily generations, per the card. Paid plans typically remove the watermark and extend duration or quality. Check klingai.com/membership/membership-plan before you promise a deliverable. There is no Kling affiliate URL in the catalog: the card links to the official site",
              "The Free plan with the 125-credit deposit. The documented test is Gen-4 Turbo at 5 s (25 credits). Gen-4.5 requires Standard or higher. The credits guide names Standard, Pro, Unlimited, Max and Team after that",
            ],
          },
        ],
        faq: [
          {
            q: "Which one do I start with?",
            a: "If the still is ready and you want a first take with the cost written down — 25 credits on Gen-4 Turbo, 5 seconds, one action and one camera — runway-primer-clip. If you want the subject + movement formula from the Image-to-Video guide, or you open Kling on a phone, kling-primer-clip. If there is no JPG yet, midjourney-prompts-que-funcionan. If you already have credits in one of them, the Kling card says to test the gesture there.",
          },
          {
            q: "Which one is cheaper?",
            a: "This page does not pick a price winner. Runway publishes credits per second: Turbo at 5, Gen-4 and Gen-4.5 at 12, and a Free deposit of 125. Kling does not publish, in the Image-to-Video guide, how many credits a 5 s clip spends. The free allowance and what each plan includes are on klingai.com/membership/membership-plan. Sketch duration, mode and whether the clip can carry a watermark, and read that page next to Runway’s How do credits work guide.",
          },
          {
            q: "Do I start in text-to-video?",
            a: "Not for the first useful clip. Kling’s Image-to-Video guide says the scene is already in the photo and the text goes to the subject and the movement. The Gen-4 guide says the same about the frame: the prompt describes motion. kling-primer-clip and runway-primer-clip both start by uploading the still. Text-to-video exists in both; on Kling 4.0 it also enters through Omni Reference.",
          },
          {
            q: "Does one replace the other?",
            a: "Not for the same first step, and neither replaces an editor. kling-primer-clip is subject + movement and a short test. runway-primer-clip is Gen-4 Turbo, one action and one camera. The same JPG in both is the test kling-primer-clip leaves for seeing which gesture reads, not a quality score. Edit, color and voiceover happen elsewhere. If the question is still versus clip, midjourney-vs-runway. For the split across still, motion and voice, mejores-herramientas-ia-video: the motion role documented there is Runway.",
          },
        ],
      },
    },
  },
  {
    slug: "gemini-vs-claude-diario",
    toolSlugs: ["gemini", "claude"],
    updatedAt: "2026-12-07",
    copy: {
      es: {
        title: "Gemini vs Claude para el día a día",
        excerpt:
          "Dos asistentes para el escritorio: uno en Gmail, Drive y el panel del hilo; el otro en el documento que vas a reescribir, con Projects y un ejemplo de voz.",
        verdict:
          "Elige Gemini cuando el día pasa por Gmail, Drive, Docs o Calendar y el entregable es corto: un email, un acta, un checklist o un plan. En el ordenador, Pregunta a Gemini es el panel del hilo (el mismo tipo de panel en Docs, Drive, Sheets, Slides y Chat), no el chat de gemini.google.com: fijas un archivo de Drive y contrastas fechas y nombres antes de pegar en Responder. El flujo está en gemini-workspace-primer-flujo. Elige Claude cuando el entregable es un documento, un informe o un texto que vas a pasar varias veces: la ficha lo deja para reescritura por capas, y un Project guarda instrucciones, un ejemplo de voz y archivos (hasta cinco Projects en el plan gratis; en planes de pago la ayuda de Anthropic describe un modo RAG que amplía el conocimiento). Primer brief: claude-briefing-documento. Combo habitual: el hilo y el archivo de Drive en Gemini; el documento largo que sale de ese seguimiento en Claude. Si ya comparaste Gemini con ChatGPT para el escritorio, sigue en gemini-vs-chatgpt-diario. Si el otro eje del día es actualidad frente a documento, la pieza es grok-vs-claude-diario. Para citas solo de fuentes que tú subiste a un cuaderno, ninguno sustituye a NotebookLM.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Emails, actas cortas, checklists y planes cuando el día ya está en Google",
              "Informes, artículos y docs que vas a reescribir, con voz y archivos de referencia",
            ],
          },
          {
            label: "Dónde lo abres",
            values: [
              "gemini.google.com y apps de iOS y Android. En el ordenador, Pregunta a Gemini arriba a la derecha en Gmail; el mismo tipo de panel en Docs, Drive, Sheets, Slides y Chat. La aplicación de gemini.google.com es otro chat: no ve el hilo que tienes abierto",
              "claude.ai, apps de iOS y Android, y escritorio (Windows y macOS). API aparte, para producto",
            ],
          },
          {
            label: "Escritura del día",
            values: [
              "Borrador corto con formato explícito: viñetas, tabla o asunto + cuerpo. Los Gems, en gemini.google.com, repiten un estilo de briefing; el flujo del panel de Gmail no los necesita",
              "Por capas: primero la estructura, luego un bloque, no el texto entero de golpe. El tono va en las instrucciones de un Project, con un párrafo de ejemplo. Artifacts y Claude Docs están en el plan gratis",
            ],
          },
          {
            label: "Contexto que se queda",
            values: [
              "Fuera de Workspace, el contexto lo adjuntas tú. En el panel, Añadir fuentes fija el archivo en esa conversación; una conversación nueva no se lo lleva. El panel no hereda un doc que no añadiste o que no puedes ver",
              "Memoria en todos los planes. Projects con instrucciones y archivos: hasta cinco en gratis. En Pro, Max, Team y Enterprise, RAG amplía el conocimiento cerca del límite de contexto (la ayuda dice hasta 10 veces). Un chat no hereda otro hilo salvo que viva en la base de conocimiento",
            ],
          },
          {
            label: "Archivos",
            values: [
              "En el chat de gemini.google.com: imagen, PDF y texto, según plan. En el panel de Gmail: Documentos, Hojas, Presentaciones y PDFs de Drive, con permiso de lectura. Un PDF del escritorio hay que subirlo a Drive antes; Añadir desde Drive no coge archivos locales. La ayuda avisa de que, con demasiadas fuentes o textos muy largos, Gemini puede usar solo una parte",
              "PDF o doc en el chat, y documentos, texto o código en la base de conocimiento de un Project. Crear y editar archivos con ejecución de código está en Free, Pro y Max. El mapa de un PDF largo, con página citada, está en claude-analizar-pdf",
            ],
          },
          {
            label: "Fuentes y búsqueda",
            values: [
              "En el panel puedes desactivar Búsqueda web. Eso quita la web abierta de ese turno; no convierte el archivo en un corpus cerrado. La ayuda de Google dice que Gemini puede omitir una fuente, citar un documento que no sostiene la frase o inventarse una fuente. Citas solo de un cuaderno: NotebookLM",
              "Búsqueda web en Free, Pro y Max. Research, la pasada más larga, está en Pro y Max. La ficha lo deja fuera cuando el primer entregable es una lista de citas clicables (ahí Perplexity) o cuando cada afirmación tiene que citar solo un corpus cerrado (NotebookLM)",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "Gratis con límites de uso y de modelo. Google AI Pro / Ultra y planes de Workspace con Gemini abren modelos más capaces, más contexto y funciones en Gmail, Docs y Meet según el plan. Pregunta a Gemini en Gmail pide un plan apto de Workspace o de IA de Google; también está en Google Workspace Experiments para cuentas personales. La API es aparte. El importe está en las páginas de Google",
              "Gratis con límites de uso y hasta cinco Projects. Pro suma más uso, Research y tareas que puedes encargar o programar. Max ofrece 5x o 20x el uso de Pro. Compartir el Project con el equipo está en Team y Enterprise. El importe cambia: míralo en la página de planes de Anthropic",
            ],
          },
          {
            label: "Riesgo principal",
            values: [
              "Enviar el primer borrador del panel: fechas y compromisos que no están en el hilo, o fiarte de un doc que no fijaste. La ficha: inventa detalles si no le pides marcar lo incierto",
              "Publicar el documento sin contrastar cifras y nombres, o asumir que un chat recuerda otro hilo sin haberlo volcado al conocimiento del Project. Si no le das el texto completo, rellena el hueco con la misma confianza",
            ],
          },
        ],
        faq: [
          {
            q: "¿Puedo quedarme con uno solo para el día a día?",
            a: "Si el día es Gmail, Drive y borradores cortos, Gemini cubre ese tramo: el panel ve el hilo y tú fijas el archivo. Si el día es reescribir documentos y guardar instrucciones por encargo, Claude es el que tiene Projects, Artifacts y Docs en el flujo de escritura. Mucha gente deja el otro en el plan gratis para contrastar un párrafo. El eje con ChatGPT está en gemini-vs-chatgpt-diario y en claude-vs-chatgpt-escritura. El eje con el asistente Grok, en grok-vs-claude-diario.",
          },
          {
            q: "¿Cuál para emails y mensajes cortos?",
            a: "Gemini, si redactas desde Gmail o el día ya está en Docs: asunto y cuerpo en el panel, y no envíes una cifra que no puedas señalar en el hilo o en el archivo. La ficha de Claude deja fuera el email corto de unas ochenta palabras. Claude encaja si el mensaje sale de un Project con instrucciones de voz o de un documento que ya estás editando.",
          },
          {
            q: "¿Cuál para un informe o un documento largo?",
            a: "Claude. Brief con objetivo, audiencia y tono, esquema antes de la prosa, y una sección por mensaje: claude-briefing-documento. Si el material ya es un PDF, el mapa con página citada está en claude-analizar-pdf. En planes de pago el conocimiento del Project puede pasar a RAG. Gemini en Gmail puede crear un documento de Google de seguimiento desde el panel, pero gemini-workspace-primer-flujo deja el documento largo fuera de ese hilo y apunta a claude-briefing-documento.",
          },
          {
            q: "¿Cuál si el trabajo es un hilo de Gmail y un archivo de Drive?",
            a: "Gemini, en el panel Pregunta a Gemini, no en gemini.google.com. Un hilo, un archivo (Doc, Hoja, Presentación o PDF de Drive), Búsqueda web desactivada si no quieres la web abierta, y Fuentes abierto antes de pegar en Responder. El método es gemini-workspace-primer-flujo. Si cada frase tiene que citar solo fuentes de un cuaderno, el flujo es notebooklm-primer-briefing.",
          },
          {
            q: "¿Hace falta un plan de pago?",
            a: "No para probar el chat. Gemini tiene acceso gratuito con límites de uso y de modelo; Pregunta a Gemini en Gmail pide un plan apto de Workspace o de IA de Google, y también está en Google Workspace Experiments para cuentas personales. Claude es gratis con tope de uso y hasta cinco Projects; Pro añade más uso y Research, y Max multiplica el uso de Pro (5x o 20x). El importe cambia: míralo en las páginas de planes de Google y en la de Anthropic.",
          },
        ],
      },
      en: {
        title: "Gemini vs Claude for daily work",
        excerpt:
          "Two assistants for the desk: one in Gmail, Drive and the thread panel; the other on the document you will rewrite, with Projects and a voice sample.",
        verdict:
          "Pick Gemini when the day runs through Gmail, Drive, Docs or Calendar and the deliverable is short: an email, notes, a checklist or a plan. On a computer, Ask Gemini is the thread panel (the same kind of panel in Docs, Drive, Sheets, Slides and Chat), not the gemini.google.com chat: you pin a Drive file and check dates and names before you paste into Reply. The flow is gemini-workspace-primer-flujo. Pick Claude when the deliverable is a document, a report or a text you will pass several times: the tool card keeps it for layered rewriting, and a Project stores instructions, a voice sample and files (up to five Projects on the free plan; on paid plans Anthropic’s help describes a RAG mode that expands knowledge). First brief: claude-briefing-documento. Usual combo: the thread and the Drive file in Gemini; the long document that comes out of that follow-up in Claude. If you already compared Gemini with ChatGPT for the desk, continue at gemini-vs-chatgpt-diario. If the other daily axis is current events versus a document, the piece is grok-vs-claude-diario. For citations only from sources you uploaded to a notebook, neither replaces NotebookLM.",
        rows: [
          {
            label: "Best for",
            values: [
              "Email, short notes, checklists and plans when the day already lives in Google",
              "Reports, articles and docs you will rewrite, with a voice and reference files",
            ],
          },
          {
            label: "Where you open it",
            values: [
              "gemini.google.com and the iOS and Android apps. On a computer, Ask Gemini at the top right in Gmail; the same kind of panel in Docs, Drive, Sheets, Slides and Chat. The gemini.google.com app is a different chat: it does not see the thread you have open",
              "claude.ai, iOS and Android apps, and desktop (Windows and macOS). Separate API, for a product",
            ],
          },
          {
            label: "Daily writing",
            values: [
              "A short draft with an explicit format: bullets, a table, or subject + body. Gems, on gemini.google.com, repeat a briefing style; the Gmail panel flow does not need them",
              "In layers: structure first, then one block, not the whole text at once. Tone lives in Project instructions, with a sample paragraph. Artifacts and Claude Docs are on the free plan",
            ],
          },
          {
            label: "Context that stays",
            values: [
              "Outside Workspace, you attach the context yourself. In the panel, Add sources pins the file to that conversation; a new conversation does not bring it along. The panel does not inherit a doc you did not add or cannot view",
              "Memory on every plan. Projects with instructions and files: up to five on free. On Pro, Max, Team and Enterprise, RAG expands knowledge near the context limit (help says up to 10 times). One chat does not inherit another thread unless it lives in the knowledge base",
            ],
          },
          {
            label: "Files",
            values: [
              "In the gemini.google.com chat: image, PDF and text, per plan. In the Gmail panel: Google Docs, Sheets, Slides and Drive PDFs, with view permission. A PDF on the desktop has to be uploaded to Drive first; Add from Drive does not take local files. Help warns that too many sources, or sources with too much text, can make Gemini use only part of the content",
              "A PDF or doc in chat, and documents, text or code in a Project knowledge base. Create and edit files with code execution on Free, Pro and Max. The map of a long PDF, with a cited page, is claude-analizar-pdf",
            ],
          },
          {
            label: "Sources and search",
            values: [
              "In the panel you can turn Web search off. That takes the open web out of that turn; it does not make the file a closed corpus. Google’s help says Gemini can omit a source it did use, cite a document that does not support the sentence, or invent a source. Citations only from a notebook: NotebookLM",
              "Web search on Free, Pro and Max. Research, the longer pass, is on Pro and Max. The tool card leaves Claude out when the first deliverable is a list of clickable citations (that is Perplexity) or when every claim must cite only a closed corpus (NotebookLM)",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "Free with usage and model limits. Google AI Pro / Ultra and Workspace plans with Gemini unlock stronger models, more context and features in Gmail, Docs and Meet depending on the plan. Ask Gemini in Gmail needs an eligible Workspace or Google AI plan; it is also in Google Workspace Experiments for personal accounts. The API is separate. The price is on Google’s plan pages",
              "Free with usage caps and up to five Projects. Pro adds more usage, Research and tasks you can hand off or schedule. Max offers 5x or 20x Pro usage. Sharing a Project with a team is on Team and Enterprise. The amount changes: check it on Anthropic’s plans page",
            ],
          },
          {
            label: "Main risk",
            values: [
              "Sending the panel’s first draft: dates and commitments that are not in the thread, or trusting a doc you did not pin. The tool card: it invents details if you do not ask it to flag what is uncertain",
              "Publishing the document without checking figures and names, or assuming one chat remembers another thread without moving that into Project knowledge. If you do not give it the full text, it fills the gap with the same confidence",
            ],
          },
        ],
        faq: [
          {
            q: "Can I keep just one for daily work?",
            a: "If the day is Gmail, Drive and short drafts, Gemini covers that stretch: the panel sees the thread and you pin the file. If the day is rewriting documents and saving instructions per job, Claude is the one with Projects, Artifacts and Docs in the writing flow. Many people leave the other on the free plan to contrast a paragraph. The ChatGPT axis is gemini-vs-chatgpt-diario and claude-vs-chatgpt-escritura. The axis with the Grok assistant is grok-vs-claude-diario.",
          },
          {
            q: "Which one for email and short messages?",
            a: "Gemini, if you draft from Gmail or the day already lives in Docs: subject and body in the panel, and do not send a figure you cannot point to in the thread or the file. The Claude card leaves out a short email of about eighty words. Claude fits when the message comes out of a Project with voice instructions or a document you are already editing.",
          },
          {
            q: "Which one for a report or a long document?",
            a: "Claude. A brief with goal, audience and tone, an outline before the prose, and one section per message: claude-briefing-documento. If the material is already a PDF, the map with a cited page is claude-analizar-pdf. On paid plans, Project knowledge can switch to RAG. Gemini in Gmail can create a follow-up Google Doc from the panel, but gemini-workspace-primer-flujo leaves the long document outside that thread and points to claude-briefing-documento.",
          },
          {
            q: "Which one if the job is a Gmail thread and a Drive file?",
            a: "Gemini, in the Ask Gemini panel, not at gemini.google.com. One thread, one file (a Doc, Sheet, Slides deck or Drive PDF), Web search off if you do not want the open web, and Sources open before you paste into Reply. The method is gemini-workspace-primer-flujo. If every sentence must cite only sources in a notebook, the flow is notebooklm-primer-briefing.",
          },
          {
            q: "Do I need a paid plan?",
            a: "Not to try the chat. Gemini has free access with usage and model limits; Ask Gemini in Gmail needs an eligible Workspace or Google AI plan, and it is also in Google Workspace Experiments for personal accounts. Claude is free with a usage cap and up to five Projects; Pro adds more usage and Research, and Max multiplies Pro usage (5x or 20x). The amount changes: check it on Google’s plan pages and on Anthropic’s.",
          },
        ],
      },
    },
  },
  {
    slug: "perplexity-vs-gemini-busqueda",
    toolSlugs: ["perplexity", "gemini"],
    updatedAt: "2026-12-11",
    copy: {
      es: {
        title: "Perplexity vs Gemini para buscar",
        excerpt:
          "Perplexity es un answer engine: busca en la web y pone citas numeradas en la respuesta. Gemini es el asistente de Google: algunas respuestas se apoyan en Search y el botón Sources aparece cuando hay enlaces.",
        verdict:
          "Elige Perplexity cuando la pregunta es de la web abierta y vas a abrir las citas. El centro de ayuda lo describe como un answer engine que busca, resume y cita; Pro Search, si el plan lo incluye, se aplica solo al usar Search y puede partir una pregunta compleja en varias búsquedas. Pasado ese límite queda la búsqueda básica, que la ayuda deja para un hecho rápido. Elige Gemini cuando la búsqueda tiene que juntar la web con Gmail, Drive, un archivo que subes o un cuaderno de NotebookLM, o cuando ya estás en gemini.google.com y quieres ver si esa respuesta trae Sources. En el chat, la ayuda de Google dice que algunas respuestas se apoyan en Search y que Sources sale cuando hay enlaces: si el botón no está, esa respuesta no trajo links. Para un informe largo los dos tienen Deep Research. El de Perplexity es el informe citado de la web (competencia, literatura, mercado). El de Gemini deja editar el plan, quitar Google Search y exportar a Docs. Si la duda era Perplexity o la búsqueda dentro de ChatGPT, sigue en perplexity-vs-chatgpt-busqueda. Abrir las fuentes, en perplexity-investigacion-con-fuentes.",
        rows: [
          {
            label: "Para qué pregunta",
            values: [
              "Answer engine: pregunta en lenguaje normal, búsqueda en la web y un resumen con citas. La ayuda pide contrastar las fuentes. Encaja cuando el trabajo es qué se ha publicado y de dónde sale",
              "Asistente en gemini.google.com. Algunas respuestas se apoyan en resultados de Google Search, y puede usar información pública de Search con el historial apagado o sin sesión. La misma ayuda dice que puede equivocarse y describir mal cómo cita",
            ],
          },
          {
            label: "Citas",
            values: [
              "Cada respuesta incluye citas numeradas al original. En Pro Search, si la respuesta usa fuentes, las cita, y la ayuda dice que las abras para comprobar lo importante. Algunas llevan etiqueta Government, Academic o Trusted: describe el sitio, no la frase, y no sustituye leerla. Sin etiqueta no es un juicio de calidad",
              "A veces hay enlaces, en el texto o en el botón Sources, con un panel a la derecha. Pueden ser webs públicas, archivos que subiste o documentos y correos de Workspace si lo conectaste. Si no ves Sources, la ayuda dice que esa respuesta no trajo enlaces. También avisa de que Gemini puede presentar como hecho algo inexacto, incluso al explicar cómo cita",
            ],
          },
          {
            label: "Búsqueda corta",
            values: [
              "Search. Pro Search no es un interruptor: se aplica solo si el plan lo incluye, hasta el límite. En una pregunta compleja puede hacer varias búsquedas y juntarlas en una respuesta citada. El follow-up sigue en la misma sesión. Pasado el límite, la búsqueda básica queda para un hecho rápido",
              "Pregunta en el chat. La información pública de Google Search se usa sola; Connected Apps no cambia eso. Para ver de dónde sale, abre Sources si el botón está. El follow-up sigue en el hilo. Si no hay botón, esa respuesta no incluyó enlaces",
            ],
          },
          {
            label: "Informe largo",
            values: [
              "Deep Research, en el menú + o escribiendo / en la web. La ayuda lo deja para una pregunta con muchas fuentes y un informe: análisis de competencia, revisión de literatura o análisis de mercado. Para una respuesta corta con fuentes, usa Search. Está en Pro, Max, Enterprise Pro y Enterprise Max; el límite mensual es más alto en Max. Si crea un Markdown, puedes descargarlo o exportarlo a PDF o DOCX",
              "Deep Research en gemini.google.com: Add files y luego Deep Research. Google Search entra marcado; puedes quitarlo. Puedes sumar Gmail o Drive si la app de Workspace está conectada, subir archivos y añadir cuadernos de NotebookLM. Editas el plan y pulsas Start research. La ayuda dice que suele tardar unos 5–10 minutos. Desde Share & export sale a Docs. Hace falta tener 18 años o más e iniciar sesión. Pro y Ultra suben el límite de informes; en Ultra el informe puede llevar gráficos, salvo que hayas incluido servicios de Workspace",
            ],
          },
          {
            label: "Acotar fuentes",
            values: [
              "Focus y el selector de fuentes ya no están en la barra de inicio: Perplexity clasifica la pregunta. Académico: More → Academic, perplexity.ai/academic, o la frase «use academic sources only» en el prompt. Un plugin conectado: + → Use a plugin, o @. Archivos de un Project: abre la sesión dentro de ese Project",
              "En Deep Research, Sources marca qué entra. Google Search viene marcado; lo quitas si el informe debe quedarse en las otras fuentes. Gmail y Drive solo con Workspace conectado. En el chat, @ elige una app conectada; eso no apaga la información pública de Search",
            ],
          },
          {
            label: "Tus archivos",
            values: [
              "Una sesión dentro de un Project busca los archivos subidos a ese Project junto con la web. Cómo agrupar hilos: perplexity-collections. Un plugin conectado se apunta con + o con @",
              "En Deep Research puedes subir archivos, sumar un cuaderno de NotebookLM y, con Workspace conectado, Gmail y Drive. En el chat, Sources puede listar el archivo que subiste o el documento de Workspace. El panel de Gmail, que es otro flujo, está en gemini-workspace-primer-flujo",
            ],
          },
          {
            label: "Plan de entrada",
            values: [
              "El plan Free (Standard) deja la búsqueda básica y un cupo limitado de Pro Search al día; Pro amplía Pro Search. Deep Research está en Pro, Max, Enterprise Pro y Enterprise Max. El cupo cambia: está en el artículo de planes del centro de ayuda",
              "La información pública de Search no exige iniciar sesión. Deep Research sí: sesión iniciada y 18 años o más, con límites diarios y de informes a la vez. Google AI Pro y Google AI Ultra suben el límite de informes. El precio está en las páginas de planes de Google",
            ],
          },
          {
            label: "Antes de usar el dato",
            values: [
              "Abre la cita. La etiqueta del dominio no prueba la frase. La guía del answer engine pide contrastar las fuentes. El método de abrirlas está en perplexity-investigacion-con-fuentes",
              "Si hay Sources, ábrelos. Si no hay botón, esa respuesta no trajo enlaces. La ayuda dice que contrastes la respuesta y que no la uses como consejo médico, legal o financiero",
            ],
          },
        ],
        faq: [
          {
            q: "¿Gemini con Search sustituye a Perplexity?",
            a: "Para una ronda de preguntas en la que el trabajo es abrir citas, Perplexity es el answer engine: citas numeradas en cada respuesta y, si el plan incluye Pro Search, se aplica al usar Search. Gemini a veces muestra Sources y a veces no. Si ya estás en un hilo de Gemini y solo quieres ver si esa respuesta trae enlaces, abre Sources. El mismo cruce con la búsqueda de ChatGPT está en perplexity-vs-chatgpt-busqueda.",
          },
          {
            q: "¿Sigue existiendo Focus en Perplexity?",
            a: "En la barra de inicio, no. El centro de ayuda dice que Focus y el selector de fuentes (Web y Academic) se quitaron y que Perplexity clasifica la pregunta. Para fuentes académicas: More → Academic en la barra lateral, perplexity.ai/academic, o la frase «use academic sources only» en el prompt.",
          },
          {
            q: "¿Qué Deep Research uso?",
            a: "Perplexity cuando el informe es de la web y encaja en los ejemplos de la ayuda: competencia, literatura o mercado. Search si basta una respuesta con fuentes. Gemini cuando el plan debe incluir Gmail, Drive, un archivo o un cuaderno de NotebookLM, o cuando quieres el informe en un Doc. En Gemini, Google Search entra marcado y puedes quitarlo. Hace falta tener 18 años o más e iniciar sesión; la ayuda dice que el informe suele tardar unos 5–10 minutos.",
          },
          {
            q: "¿La etiqueta Academic o Trusted basta para citar?",
            a: "No. En Perplexity la etiqueta describe el sitio entero, no el artículo ni la frase, y la ayuda dice que no sustituye leer la fuente. Sin etiqueta no es un juicio de calidad. En Gemini, un enlace de Sources es el puntero: ábrelo. La referencia del texto es la fuente que abriste. El método está en perplexity-investigacion-con-fuentes.",
          },
          {
            q: "¿Y si las fuentes ya las elegí yo?",
            a: "Si cada frase tiene que salir de un cuaderno cerrado, el flujo es NotebookLM: notebooklm-primer-briefing y notebooklm-vs-perplexity-investigacion. Perplexity entra antes, cuando aún buscas qué se ha publicado. Gemini Deep Research puede sumar un cuaderno y, si quitas Google Search, dejar la web pública fuera de ese informe.",
          },
        ],
      },
      en: {
        title: "Perplexity vs Gemini for search",
        excerpt:
          "Perplexity is an answer engine: it searches the web and puts numbered citations on the answer. Gemini is Google’s assistant: some answers are grounded on Search, and the Sources button shows up when there are links.",
        verdict:
          "Pick Perplexity when the question is on the open web and you will open the citations. The help center describes it as an answer engine that searches, summarizes and cites; Pro Search, if your plan includes it, applies on its own when you use Search and can split a complex question into several searches. Past that limit, basic search remains, which the help center keeps for a quick fact. Pick Gemini when the search has to combine the web with Gmail, Drive, a file you upload or a NotebookLM notebook, or when you are already on gemini.google.com and want to see whether that answer has Sources. In the chat, Google’s help says some answers are grounded on Search and that Sources appears when there are links: if the button is missing, that answer brought none. For a long report both have Deep Research. Perplexity’s is the cited web report (competitors, literature, a market). Gemini’s lets you edit the plan, turn Google Search off and export to Docs. If the question was Perplexity or search inside ChatGPT, continue at perplexity-vs-chatgpt-busqueda. Opening the sources is perplexity-investigacion-con-fuentes.",
        rows: [
          {
            label: "Which question",
            values: [
              "An answer engine: a plain-language question, a web search and a summary with citations. Help asks you to check the sources. It fits when the job is what was published and where it comes from",
              "The assistant at gemini.google.com. Some answers are grounded on Google Search results, and it can use public information from Search with History off or signed out. The same help says it can be wrong and can misdescribe how it cites",
            ],
          },
          {
            label: "Citations",
            values: [
              "Each answer includes numbered citations to the original. In Pro Search, when an answer draws on sources, it cites them, and help says to open them to check important claims. Some carry a Government, Academic or Trusted label: it describes the site, not the sentence, and it does not replace reading it. No label is not a quality judgment",
              "Sometimes there are links, in the text or on the Sources button, with a panel on the right. They can be public websites, files you uploaded, or Workspace docs and emails if you connected it. If you do not see Sources, help says that answer did not include links. It also warns that Gemini can present inaccurate information as fact, including when it explains how it cites",
            ],
          },
          {
            label: "Short search",
            values: [
              "Search. Pro Search is not a switch: it applies on its own if the plan includes it, up to the limit. On a complex question it can run several searches and combine them into one cited answer. A follow-up stays in the same session. Past the limit, basic search remains for a quick fact",
              "Ask in the chat. Public information from Google Search is used on its own; Connected Apps do not change that. To see where a claim comes from, open Sources if the button is there. A follow-up stays in the thread. If there is no button, that answer did not include links",
            ],
          },
          {
            label: "Long report",
            values: [
              "Deep Research, from the + menu or by typing / on the web. Help keeps it for a question that needs many sources and a report: a competitor analysis, a literature review or a market analysis. For a short answer with sources, use Search. It is on Pro, Max, Enterprise Pro and Enterprise Max; the monthly limit is higher on Max. If it creates a Markdown file, you can download it or export it as PDF or DOCX",
              "Deep Research at gemini.google.com: Add files, then Deep Research. Google Search is on by default; you can turn it off. You can add Gmail or Drive if the Workspace app is connected, upload files and add NotebookLM notebooks. You edit the plan and click Start research. Help says it usually takes about 5–10 minutes. Share & export sends it to Docs. You need to be 18 or over and signed in. Pro and Ultra raise the report limit; on Ultra the report may include charts, unless you included Workspace services",
            ],
          },
          {
            label: "Narrowing sources",
            values: [
              "Focus and the source picker are no longer on the home search bar: Perplexity classifies the question. Academic: More → Academic, perplexity.ai/academic, or the phrase “use academic sources only” in the prompt. A connected plugin: + → Use a plugin, or @. Project files: start the session inside that Project",
              "In Deep Research, Sources chooses what goes in. Google Search starts selected; clear it if the report should stay on the other sources. Gmail and Drive only with Workspace connected. In the chat, @ picks a connected app; that does not turn off public information from Search",
            ],
          },
          {
            label: "Your files",
            values: [
              "A session inside a Project searches the files uploaded to that Project alongside the web. How to group threads: perplexity-collections. A connected plugin is targeted with + or @",
              "In Deep Research you can upload files, add a NotebookLM notebook and, with Workspace connected, Gmail and Drive. In the chat, Sources can list the file you uploaded or the Workspace document. The Gmail panel, which is a different flow, is gemini-workspace-primer-flujo",
            ],
          },
          {
            label: "Entry plan",
            values: [
              "The Free (Standard) plan leaves basic search and a limited Pro Search allowance per day; Pro extends Pro Search. Deep Research is on Pro, Max, Enterprise Pro and Enterprise Max. The allowance changes: it is on the plans article in the help center",
              "Public information from Search does not require you to sign in. Deep Research does: signed in and 18 or over, with daily limits and a limit on reports at the same time. Google AI Pro and Google AI Ultra raise the report limit. The price is on Google’s plan pages",
            ],
          },
          {
            label: "Before you use the fact",
            values: [
              "Open the citation. A domain label does not prove the sentence. The answer-engine guide asks you to check the sources. The method for opening them is perplexity-investigacion-con-fuentes",
              "If Sources is there, open it. If the button is missing, that answer brought no links. Help says to double-check the response and not to use it as medical, legal or financial advice",
            ],
          },
        ],
        faq: [
          {
            q: "Does Gemini with Search replace Perplexity?",
            a: "For a run of questions where the job is opening citations, Perplexity is the answer engine: numbered citations on each answer and, if the plan includes Pro Search, it applies when you use Search. Gemini sometimes shows Sources and sometimes does not. If you are already in a Gemini thread and only want to see whether that answer has links, open Sources. The same split with ChatGPT search is perplexity-vs-chatgpt-busqueda.",
          },
          {
            q: "Does Focus still exist in Perplexity?",
            a: "Not on the home search bar. The help center says Focus and the source picker (Web and Academic) were removed and that Perplexity classifies the question. For academic sources: More → Academic in the left sidebar, perplexity.ai/academic, or the phrase “use academic sources only” in the prompt.",
          },
          {
            q: "Which Deep Research do I use?",
            a: "Perplexity when the report is from the web and matches the help examples: competitors, literature or a market. Search when a short answer with sources is enough. Gemini when the plan should include Gmail, Drive, a file or a NotebookLM notebook, or when you want the report in a Doc. In Gemini, Google Search starts selected and you can turn it off. You need to be 18 or over and signed in; help says the report usually takes about 5–10 minutes.",
          },
          {
            q: "Is an Academic or Trusted label enough to cite?",
            a: "No. In Perplexity the label describes the whole site, not the article or the sentence, and help says it does not replace reading the source. No label is not a quality judgment. In Gemini, a Sources link is the pointer: open it. The reference in your text is the source you opened. The method is perplexity-investigacion-con-fuentes.",
          },
          {
            q: "What if I already chose the sources?",
            a: "If every sentence has to come from a closed notebook, the flow is NotebookLM: notebooklm-primer-briefing and notebooklm-vs-perplexity-investigacion. Perplexity comes first, when you are still looking up what was published. Gemini Deep Research can add a notebook and, if you turn Google Search off, leave the public web out of that report.",
          },
        ],
      },
    },
  },
  {
    slug: "capcut-vs-descript-video",
    toolSlugs: ["capcut", "descript"],
    updatedAt: "2026-12-16",
    copy: {
      es: {
        title: "CapCut vs Descript para un vídeo corto (2026)",
        excerpt:
          "Los dos editan un vídeo que ya tienes. CapCut lo monta en la línea de tiempo: Auto captions y un plano de stock. Descript lo corta en el texto: borrar una palabra quita ese momento del vídeo, y los subtítulos salen del script.",
        verdict:
          "Para un vídeo corto en el que el trabajo es el plano — talking head en vertical, subtítulos que se leen en el móvil y un corte de B-roll — CapCut. La ayuda How do I recognise subtitles? (30 de enero de 2026, capcut.com) documenta Auto captions en la web, en el escritorio (Windows y macOS) y en el móvil (iOS y Android): idioma hablado, Generate, y corrección de texto, timing y estilo. El flujo está en capcut-subtitulos-broll. Para un vídeo corto en el que el trabajo es lo dicho — quitar tangentes y muletillas, y que el vídeo se mueva con el texto — Descript. La ayuda Edit like a doc (help.descript.com) dice que borrar una palabra quita ese momento del audio o del vídeo, y que cortar y pegar una frase mueve el medio con ella. La ayuda Captions construye los subtítulos desde el script que dejaste. El flujo del sitio, descript-editar-podcast, exporta el audio; la ayuda es la que aplica el mismo corte al vídeo. Si después de ese corte quieres el 9:16 y el stock de capcut-subtitulos-broll, el plano de apoyo va a CapCut. Si el talking head aún no existe, ninguno de los dos lo genera: runway-primer-clip o kling-primer-clip.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Un short con subtítulos en pantalla y un corte visual en la línea de tiempo. La ficha lo deja para Reels, TikTok y Shorts con talking head. capcut-subtitulos-broll asume un A-roll de 30–90 s en 9:16",
              "Un corto que sale de una grabación y se decide en el texto: qué frase se queda. Edit like a doc edita el vídeo al borrar palabras. descript-editar-podcast documenta ese corte en un episodio de 5–20 min y exporta el audio; el vídeo lo cubre la ayuda, no ese export",
            ],
          },
          {
            label: "Dónde se edita",
            values: [
              "Web en capcut.com, escritorio Windows y macOS, y app de iOS y Android. La ayuda de subtítulos del 30 de enero de 2026 documenta Auto captions en las tres. La ficha lista las mismas plataformas",
              "Web en descript.com. La ficha lista también macOS y Windows, y Edit like a doc da atajos de Mac y de Windows. Esta página no documenta una app móvil: no está en la ficha",
            ],
          },
          {
            label: "Cómo se corta",
            values: [
              "En la línea de tiempo. capcut-subtitulos-broll recorta el A-roll, pone el B-roll en una pista de encima y deja la voz del A-roll. El artículo de captions del 13 de noviembre de 2026 corrige bloques: reescribir la palabra, partir el bloque en una pausa y acortar el que se queda en pantalla",
              "En el script. Seleccionas el texto y pulsas Delete o Backspace: sale del transcript y del medio. Cortar y pegar mueve el audio o el vídeo con la frase. El borrado se puede deshacer: clic derecho en el límite del corte y Restore removed media. La FAQ de descript.com dice que la línea de tiempo está para el ajuste fino y que se puede hacer un vídeo entero sin tocarla",
            ],
          },
          {
            label: "Subtítulos",
            values: [
              "Auto captions (también Recognise subtitles): reconocimiento de voz del audio hablado. En la web, el artículo del 13 de noviembre de 2026 abre Captions, elige Auto captions, el idioma hablado y Generate. Ese panel lista también Manual captions, Upload caption file y Auto lyrics. Luego se editan texto, timing y estilo; fuente, tamaño, color y movimiento van cuando el texto ya está bien. El mismo artículo dice que el reconocimiento se equivoca con ruido, acentos, habla rápida o audio bajo, pide quitar la música antes de generar, una sola voz, y en la web Chrome o Edge. Hay que reproducir el vídeo entero con sonido antes de exportar. El export de un archivo de captions, en ese artículo, vale para las líneas reconocidas automáticamente. La ayuda de enero de 2026 añade que un export por lotes de .srt puede estar solo en escritorio o web, según región y versión. En escritorio documenta fuente, animación y, en algunas regiones, detección de hablante. El entregable de capcut-subtitulos-broll es el MP4 con los subtítulos quemados",
              "La ayuda Captions los construye desde el script, con el tiempo y el sync del texto que dejaste. Panel Captions, un estilo para la escena actual o para todas, y en Properties fuente, tamaño, alineación, colores, trazo y animación de línea. Se puede separar una capa por hablante. Borrar la capa de captions no borra el script. descript-editar-podcast avisa de que exportar vídeo con captions es posible y de que ese flujo se queda en el audio",
            ],
          },
          {
            label: "Plano de apoyo",
            values: [
              "Stock con búsqueda. How to Use Stock Footage and Music in CapCut (13 de noviembre de 2026) usa, en escritorio, Media > Library para el plano y Audio > Music para la música, y describe en la web la pestaña Stock materials, con temas y búsqueda. capcut-subtitulos-broll coloca un insert corto encima del A-roll, del orden de 2–4 s, y mantiene la voz. La homepage nombra un generador de vídeo a partir de palabras o de una imagen. La ficha dice que esa ruta de AI media (texto-a-vídeo o imagen-a-vídeo) depende del plan y de la región, y que los modelos rotan en la UI. Si no aparece, el tutorial importa un MP4",
              "La homepage dice que un hueco se puede rellenar con vídeo, voz, música o imágenes generados, eligiendo el modelo. Esta comparativa no cita ahí una biblioteca de stock con marca de uso comercial. El stock con búsqueda que queda documentado es el de CapCut, en capcut-subtitulos-broll",
            ],
          },
          {
            label: "Voz",
            values: [
              "Las ayudas de captions citadas aquí no documentan un Remove filler words. Piden una voz clara, sin música de fondo al generar, y corregir a mano nombres, cifras y jerga. capcut-subtitulos-broll hace esa revisión antes de estilizar",
              "Remove filler words, en la ayuda Filler words: detecta um, uh y you know en transcripciones en inglés. En los planes actuales gasta AI credits. Cada caso se puede borrar (texto y audio), sustituir por un silencio, ignorar (tacha el texto y quita el audio) o quitar solo del transcript. Avoid harsh cuts se salta la muletilla que cortaría la palabra de al lado. Studio Sound, en su ayuda, baja ruido de fondo, eco y otras distracciones de una grabación: hace falta internet, se aplica al archivo entero, tiene un control de intensidad y gasta AI credits. No actúa sobre voz generada por texto. Edit like a doc nombra también Shorten word gaps para acortar pausas largas. descript-editar-podcast aplica las muletillas una vez y Studio Sound con moderación, y manda escuchar",
            ],
          },
          {
            label: "Primer flujo",
            values: [
              "capcut-subtitulos-broll (22 min): proyecto 9:16, importar el A-roll, Auto captions en el idioma hablado, corregir el texto, un solo estilo con contraste, un B-roll de stock o un MP4 importado, export MP4 y reproducir entero con sonido",
              "descript-editar-podcast (25 min): proyecto de audio, esperar la transcripción, corregir nombres, borrar una o dos tangentes en el texto, Remove filler words una vez, Studio Sound con moderación, una línea regrabada u Overdub si el plan y el consentimiento están (la ficha lo deja según plan), y export MP3 o WAV. Underlord, en la homepage, es el editor de IA al que le dices qué quieres; el tutorial lo usa para una tarea corta, resumir temas o proponer un título, no para borrar sin escuchar",
            ],
          },
          {
            label: "Plan y licencia",
            values: [
              "La homepage de capcut.com dice que no hace falta tarjeta. La ficha habla de un tier gratuito con edición básica y captions, según la política vigente, y de CapCut Pro y los planes superiores para ampliar el export sin marca, los efectos y la generación con IA. El artículo de captions del 13 de noviembre de 2026 dice que el acceso cambia por plan, plataforma, cuenta, región y rollout, y que Auto captions puede incluir funciones solo de Pro: un plan Standard a veces las deja probar al editar y las marca al exportar. El Materials License Agreement (22 de enero de 2026) separa los materiales de uso personal de los Dual Use, marcados en la plataforma (commercial use o commercial); la música es otra biblioteca. Una ayuda aparte dice que hay materiales de pago y que el acceso puede variar por región, plataforma o grupo. Esta página no copia precios ni cupos: están en capcut.com. No hay URL de afiliado de CapCut en el catálogo: el enlace de la ficha es el oficial, https://www.capcut.com",
              "La FAQ de descript.com dice que hay un plan gratuito, sin tarjeta, y que se cambia de plan al quedarse corto de límites. La ficha añade que los minutos de transcripción, la resolución de export, Overdub y las funciones de equipo dependen del plan. Remove filler words y Studio Sound gastan AI credits en los planes actuales; esta página no publica cuántos. Los límites están en descript.com. No hay URL de afiliado de Descript en el catálogo: el enlace de la ficha es el oficial, https://www.descript.com",
            ],
          },
        ],
        faq: [
          {
            q: "¿Por cuál empiezo?",
            a: "Si el archivo ya es un talking head y el short necesita subtítulos en pantalla y un plano de stock, capcut-subtitulos-broll. Si la grabación todavía tiene tangentes y muletillas, descript-editar-podcast: el tutorial exporta el audio, y Edit like a doc es la ayuda que aplica el mismo borrado de texto al vídeo. Si aún no hay plano, runway-primer-clip o kling-primer-clip.",
          },
          {
            q: "¿Cuál es más barato?",
            a: "Esta página no elige un ganador de precio. CapCut dice en la homepage que no hace falta tarjeta. Descript dice en su FAQ que hay un plan gratuito, sin tarjeta, y que se sube de plan al quedarse corto de límites. Los cupos, lo que queda en Pro y cuántos AI credits gasta una pasada no están copiados aquí. Léelos en capcut.com y en descript.com antes de prometer un volumen.",
          },
          {
            q: "¿Los subtítulos salen listos?",
            a: "No salen cerrados en ninguno de los dos. En CapCut, el artículo del 13 de noviembre de 2026 pide reproducir el vídeo entero con sonido: el reconocimiento se equivoca con ruido, acentos, habla rápida y términos. En Descript, la ayuda Captions sigue al script, así que un nombre mal transcrito se queda si no lo corriges. capcut-subtitulos-broll y descript-editar-podcast empiezan por esa corrección. En Descript, Remove filler words está documentado para transcripciones en inglés.",
          },
          {
            q: "¿Uno sustituye al otro?",
            a: "No en el mismo paso. CapCut es la línea de tiempo, el stock y el MP4 vertical de capcut-subtitulos-broll. Descript es el corte por texto, las muletillas en inglés y Studio Sound sobre la grabación. Si el short necesita las dos cosas, el orden de esta página es el texto en Descript y después el 9:16 y el B-roll en CapCut. Ninguno genera el talking head: eso es runway-primer-clip o kling-primer-clip. Para una locución desde un guion, la ficha de Descript apunta a ElevenLabs; no es este corte.",
          },
        ],
      },
      en: {
        title: "CapCut vs Descript for a short video (2026)",
        excerpt:
          "Both edit a video you already have. CapCut builds it on the timeline: Auto captions and a stock shot. Descript cuts it in the text: delete a word and that moment leaves the video, and the captions come from the script.",
        verdict:
          "For a short video whose job is the picture — a vertical talking head, subtitles that read on a phone and one B-roll cut — CapCut. The help article How do I recognise subtitles? (30 January 2026, capcut.com) documents Auto captions on the web, on desktop (Windows and macOS) and on mobile (iOS and Android): spoken language, Generate, then fixes to text, timing and style. The flow is capcut-subtitulos-broll. For a short video whose job is what was said — cutting tangents and filler words, and having the video move with the text — Descript. The Edit like a doc article (help.descript.com) says deleting a word removes that moment from the audio or the video, and that cutting and pasting a sentence moves the media with it. The Captions article builds subtitles from the script you kept. The site flow, descript-editar-podcast, exports the audio; the help article is what applies the same cut to video. If you then want the 9:16 frame and the stock from capcut-subtitulos-broll, the supporting shot goes to CapCut. If the talking head does not exist yet, neither one generates it: runway-primer-clip or kling-primer-clip.",
        rows: [
          {
            label: "Best for",
            values: [
              "A short with on-screen subtitles and a visual cut on the timeline. The card keeps it for Reels, TikTok and Shorts with a talking head. capcut-subtitulos-broll assumes a 30–90 s A-roll in 9:16",
              "A short that comes from a recording and is decided in the text: which sentence stays. Edit like a doc edits the video when you delete words. descript-editar-podcast documents that cut on a 5–20 min episode and exports the audio; video is covered by the help article, not by that export",
            ],
          },
          {
            label: "Where you edit",
            values: [
              "Web at capcut.com, desktop on Windows and macOS, and the iOS and Android apps. The 30 January 2026 subtitles article documents Auto captions on all three. The card lists the same platforms",
              "Web at descript.com. The card also lists macOS and Windows, and Edit like a doc gives Mac and Windows shortcuts. This page does not document a mobile app: it is not on the card",
            ],
          },
          {
            label: "How you cut",
            values: [
              "On the timeline. capcut-subtitulos-broll trims the A-roll, places B-roll on a track above it and keeps the A-roll voice. The 13 November 2026 captions article fixes blocks: retype the word, split the block at a pause and shorten the one that stays on screen",
              "In the script. Select the text and press Delete or Backspace: it leaves the transcript and the media. Cut and paste moves the audio or the video with the sentence. The delete can be undone: right-click the edit boundary and choose Restore removed media. The descript.com FAQ says the timeline is there for fine control and that you can make a whole video without touching it",
            ],
          },
          {
            label: "Subtitles",
            values: [
              "Auto captions (also called Recognise subtitles): speech recognition of the spoken audio. On the web, the 13 November 2026 article opens Captions, chooses Auto captions, the spoken language and Generate. That panel also lists Manual captions, Upload caption file and Auto lyrics. You then edit text, timing and style; font, size, color and motion come once the wording is right. The same article says recognition mishears noise, accents, fast speech or low audio, and it asks you to remove music before generating, to keep one voice, and to use Chrome or Edge on the web. Play the full video with sound before export. A caption-file export, in that article, applies to automatically recognized lines. The January 2026 help adds that a batch .srt export may exist only on desktop or web, depending on region and version. On desktop it documents font, animation and, in some regions, speaker detection. The deliverable in capcut-subtitulos-broll is the MP4 with burned-in subtitles",
              "The Captions article builds them from the script, with the timing and sync of the text you kept. Captions panel, one style for the current scene or for all scenes, and in Properties font, size, alignment, colors, stroke and line animation. You can give each speaker its own layer. Deleting the captions layer does not delete the script. descript-editar-podcast notes that exporting video with captions is possible and that its flow stays on the audio",
            ],
          },
          {
            label: "Supporting shot",
            values: [
              "Searchable stock. How to Use Stock Footage and Music in CapCut (13 November 2026) uses Media > Library for the shot and Audio > Music for the music on desktop, and describes a Stock materials tab on the web, with themes and search. capcut-subtitulos-broll places one short insert over the A-roll, on the order of 2–4 s, and keeps the voice. The homepage names a video generator from words or from an image. The card says that AI media route (text-to-video or image-to-video) depends on plan and region, and that the models rotate in the UI. If it is not there, the tutorial imports an MP4",
              "The homepage says a gap can be filled with generated video, voice, music or images, choosing the model. This comparison does not cite a stock library with a commercial-use mark on that page. The searchable stock documented here is CapCut's, in capcut-subtitulos-broll",
            ],
          },
          {
            label: "Voice",
            values: [
              "The captions help cited here does not document a Remove filler words action. It asks for a clear voice, no background music while generating, and a manual fix of names, numbers and jargon. capcut-subtitulos-broll does that review before styling",
              "Remove filler words, in the Filler words article: it detects um, uh and you know in English transcripts. On current plans it spends AI credits. Each instance can be deleted (text and audio), replaced with a gap, ignored (the text is struck and the audio is removed) or removed from the transcript only. Avoid harsh cuts skips a filler that would clip the neighboring word. Studio Sound, in its article, reduces background noise, echo and other distractions on a recording: it needs internet, applies to the whole file, has an intensity control and spends AI credits. It does not run on speech generated from text. Edit like a doc also names Shorten word gaps for long pauses. descript-editar-podcast runs filler removal once and Studio Sound in moderation, and tells you to listen",
            ],
          },
          {
            label: "First flow",
            values: [
              "capcut-subtitulos-broll (22 min): a 9:16 project, import the A-roll, Auto captions in the spoken language, fix the text, one high-contrast style, one stock B-roll or an imported MP4, export MP4 and play the whole file with sound",
              "descript-editar-podcast (25 min): an audio project, wait for the transcript, fix names, delete one or two tangents in the text, Remove filler words once, Studio Sound in moderation, one re-recorded line or Overdub when the plan and consent are in place (the card keeps Overdub per plan), and export MP3 or WAV. Underlord, on the homepage, is the AI editor you tell what you want; the tutorial uses it for a narrow task, summarizing topics or suggesting a title, not for deleting without listening",
            ],
          },
          {
            label: "Plan and license",
            values: [
              "The capcut.com homepage says no credit card is required. The card describes a free tier with basic editing and captions, under the current policy, and CapCut Pro and higher plans as what extends watermark-free export, effects and AI generation. The 13 November 2026 captions article says access changes by plan, platform, account, region and rollout, and that Auto captions can include Pro-only functionality: a Standard plan sometimes lets you try it while editing and flags it at export. The Materials License Agreement (22 January 2026) separates personal-use materials from Dual Use materials, marked on the platform (commercial use or commercial); music is a separate library. Another help article says some materials are paid and that access can vary by region, platform or group. This page does not copy prices or allowances: they are on capcut.com. There is no CapCut affiliate URL in the catalog: the card links to the official site, https://www.capcut.com",
              "The descript.com FAQ says there is a free plan, no credit card, and that you upgrade when you outgrow the limits. The card adds that transcription minutes, export resolution, Overdub and team features depend on the plan. Remove filler words and Studio Sound spend AI credits on current plans; this page does not publish how many. The limits are on descript.com. There is no Descript affiliate URL in the catalog: the card links to the official site, https://www.descript.com",
            ],
          },
        ],
        faq: [
          {
            q: "Which one do I start with?",
            a: "If the file is already a talking head and the short needs on-screen subtitles and a stock shot, capcut-subtitulos-broll. If the recording still has tangents and fillers, descript-editar-podcast: the tutorial exports the audio, and Edit like a doc is the help article that applies the same text delete to video. If there is no shot yet, runway-primer-clip or kling-primer-clip.",
          },
          {
            q: "Which one is cheaper?",
            a: "This page does not pick a price winner. CapCut says on the homepage that no credit card is required. Descript says in its FAQ that there is a free plan, no credit card, and that you upgrade when you outgrow the limits. Allowances, what stays on Pro and how many AI credits one pass spends are not copied here. Read them on capcut.com and descript.com before you promise a volume.",
          },
          {
            q: "Do the captions come out finished?",
            a: "They are not finished in either one. On CapCut, the 13 November 2026 article asks you to play the full video with sound: recognition mishears noise, accents, fast speech and specialist terms. On Descript, the Captions article follows the script, so a mistranscribed name stays if you do not fix it. capcut-subtitulos-broll and descript-editar-podcast both start with that correction. On Descript, Remove filler words is documented for English transcripts.",
          },
          {
            q: "Does one replace the other?",
            a: "Not for the same step. CapCut is the timeline, the stock and the vertical MP4 in capcut-subtitulos-broll. Descript is the text cut, English filler words and Studio Sound on the recording. If the short needs both, the order on this page is the text in Descript and then the 9:16 frame and the B-roll in CapCut. Neither generates the talking head: that is runway-primer-clip or kling-primer-clip. For a voiceover from a script, the Descript card points to ElevenLabs; that is a different job.",
          },
        ],
      },
    },
  },
  {
    slug: "elevenlabs-vs-descript-locucion",
    toolSlugs: ["elevenlabs", "descript"],
    updatedAt: "2026-12-21",
    copy: {
      es: {
        title: "ElevenLabs vs Descript para una locución (2026)",
        excerpt:
          "Los dos pueden leer un guion en voz alta. ElevenLabs genera el audio en Text to Speech y lo descargas. Descript genera la misma clase de voz dentro del proyecto, con modelos de ElevenLabs, y deja el corte, el vídeo y la exportación en el mismo sitio.",
        verdict:
          "Para una locución cuyo entregable es el audio — un guion ya cerrado, una voz, un archivo que luego pegas en el clip — ElevenLabs. La guía de producto Text to Speech pide pegar el texto, elegir la voz, ajustar si hace falta y pulsar Generate. El flujo está en elevenlabs-primer-voiceover. Para una locución que tiene que vivir dentro de un vídeo o un episodio que ya editas por texto — el guion se escribe en el proyecto, o una toma grabada se sustituye por una voz — Descript. La ayuda Generate text-to-speech audio (help.descript.com) dice que Descript usa tres modelos de ElevenLabs: Multilingual v2, ElevenLabs v3 y ElevenLabs v4. Si el episodio ya está grabado y el trabajo es cortar tangentes, el flujo es descript-editar-podcast: ahí la voz ya existe. Ninguno de los dos monta el clip: el MP3 de ElevenLabs se pega en el editor, y en Descript el montaje es el propio proyecto.",
        rows: [
          {
            label: "Mejor para",
            values: [
              "Una locución desde un guion, cuando el archivo de audio es el entregable. La página Text to Speech (elevenlabs.io) nombra voiceovers de vídeo, audiolibros y narración de podcast. elevenlabs-primer-voiceover asume un guion de 30–60 s y una voz de biblioteca",
              "Una locución que se genera y se coloca en el mismo proyecto donde editas el vídeo o el audio. La ayuda de texto a voz genera el habla desde el guion con una voz de stock o un clon propio. descript-editar-podcast cubre el otro caso: el episodio ya grabado, cortado por texto y exportado en MP3 o WAV",
            ],
          },
          {
            label: "Dónde se hace",
            values: [
              "Web en elevenlabs.io, en Text to Speech. La ficha del catálogo lista web y API. elevenlabs-primer-voiceover se queda en la web de síntesis y deja fuera Voice Cloning, Studio y la API",
              "Web en descript.com. La ficha lista también macOS y Windows. La ayuda de texto a voz trabaja dentro de la composición: Add speaker, Write mode y Done writing",
            ],
          },
          {
            label: "Cómo sale la voz",
            values: [
              "Pegas el guion, eliges la voz, eliges el modelo y pulsas Generate. La guía de producto ordena el peso así: primero la voz, después el modelo, después los ajustes. En la web, la FAQ de precios dice que cada modelo cuesta 1 crédito por carácter. El idioma del audio sale del texto; la guía de producto dice que el acento lo marca la voz, y pide una voz nativa del idioma",
              "Asignas un Speaker con voz, escribes el guion en Write mode y, al pulsar Done writing, Descript genera el habla de todo el guion. Con varios hablantes, seleccionas el texto, pulsas @ y asignas el Speaker. Con v3 o v4 puedes añadir etiquetas de tono; la ayuda dice que Multilingual v2 no las admite. El habla generada no se edita en la línea de tiempo hasta convertirla en una capa de audio normal",
            ],
          },
          {
            label: "Voces y modelos",
            values: [
              "La guía de producto lista Default Voices, Voice Library, Voice Design, Instant Voice Cloning y Professional Voice Cloning. Para un idioma concreto pide una voz nativa: una voz inglesa leyendo francés suele conservar el acento inglés. Modelos documentados en esa guía: Eleven v4 (90+ idiomas, hasta 100.000 caracteres), Eleven v3 (70+ idiomas, 5.000 caracteres), Multilingual v2 (29 idiomas, 10.000 caracteres, el más estable en textos largos) y Flash v2.5. elevenlabs-primer-voiceover empieza por una voz de biblioteca, sin clonar",
              "La ayuda Stock AI voices separa Recommended speakers, la lista corta de Descript, y voces de la comunidad de ElevenLabs. Esas voces de comunidad las puede retirar su dueño; para un uso repetido, la ayuda pide una Recommended. La tabla de precios (21 de diciembre de 2026) marca Stock AI speakers como Limited en Free, 25+ en Hobbyist y Creator, y 60+ en Business. El modelo se elige en App Settings > AI models > AI speech y vale para todos los proyectos. El clon propio exige una declaración de consentimiento grabada, en inglés, aunque el audio vaya en otro idioma",
            ],
          },
          {
            label: "Locución en español",
            values: [
              "La documentación de Text to Speech lista, para Multilingual v2, Spanish (Spain, Mexico). Esa lista de Multilingual v2 tiene 29 idiomas. Flash v2.5 documenta 32. Eleven v4 documenta 90+ idiomas y Eleven v3, 70+. La guía de producto pide una voz nativa del idioma del guion. Esta página no puntúa el acento: hay que oír la toma",
              "La ayuda Generate text-to-speech audio lista los idiomas admitidos y, para el español, solo Spanish (US). Pide una voz cuya etiqueta de idioma coincida con el guion: si no coinciden, el audio puede generarse y sonar menos natural. Una locución que necesite español de España queda fuera de esa lista publicada",
            ],
          },
          {
            label: "Si ya hay una grabación",
            values: [
              "Text to Speech lee un texto. La documentación citada aquí no describe sustituir una frase ya grabada dentro de un episodio. Si la toma existe y hay que cortarla, ese trabajo no es esta generación",
              "Convert to AI speech cambia la voz de una toma y deja las mismas palabras; gasta AI credits y la ayuda pide hacerlo pronto, antes de acumular cortes y capas. Regenerate, para cambiar lo que se dijo, pide un clon autorizado, solo admite audio en inglés y limita el reemplazo a 1.200 caracteres. descript-editar-podcast usa la regrabación o el parche de una línea, y deja el corte del episodio en el texto",
            ],
          },
          {
            label: "Primer flujo",
            values: [
              "elevenlabs-primer-voiceover (15 min): guion de 4–6 frases, Text to Speech, voz de biblioteca, Eleven v3 o Multilingual v2, 2–3 tomas, reescribir la frase que falla y descargar el MP3 para oírlo sobre el clip. El tutorial es de septiembre de 2026 y todavía nombra esos dos modelos; la guía actual también documenta Eleven v4",
              "Para generar la locución dentro del proyecto: la ayuda de texto a voz, Speaker con voz, Write mode, Done writing, y escuchar. Para un episodio ya grabado: descript-editar-podcast (25 min), transcripción, cortes por texto, muletillas, Studio Sound y export MP3 o WAV. Ese tutorial apunta a elevenlabs-primer-voiceover cuando la voz todavía no existe",
            ],
          },
          {
            label: "Plan, uso y licencia",
            values: [
              "Precios leídos el 21 de diciembre de 2026 en elevenlabs.io/pricing, sin impuestos. Free: 0 USD al mes, 10.000 créditos. Starter: 6 USD al mes en facturación mensual, 30.000 créditos y Commercial License; el primer mes a 1 USD es una oferta de un solo uso. Creator: 22 USD y 121.000 créditos. Pro: 99 USD y 600.000 créditos. La FAQ de esa página dice que en la web Text to Speech gasta 1 crédito por carácter, y que una generación llega a 10.000 caracteres en Eleven v4 y a 5.000 en los demás modelos. La ayuda Can I publish the content I generate on the platform? dice que el plan gratuito no incluye licencia comercial, que al publicar en Free hay que atribuir elevenlabs.io o 11.ai en el título, y que los planes de pago incluyen licencia comercial si no usas Beta Services. El audio generado durante una suscripción de pago se puede usar comercialmente después, según esa misma ayuda. Hay enlace de afiliado de ElevenLabs en el catálogo; esta página no lo copia",
              "Precios leídos el 21 de diciembre de 2026 en descript.com/pricing. Free: 0 USD, sin tarjeta según la FAQ. Hobbyist: 24 USD por persona al mes, o 16 USD al mes si se factura el año. Creator: 35 USD al mes, o 24 USD en anual. Business: 65 USD al mes, o 50 USD en anual. Enterprise: precio a consultar. La tabla marca Text-to-speech, Custom voice clones y Regenerate como Limited en Free e Included desde Hobbyist. Free incluye 60 minutos de media al mes y 100 AI credits de un solo depósito. La ayuda de créditos dice que AI speech gasta AI credits, que un texto a voz más largo gasta más, y que el modelo cambia el coste; no publica cuántos créditos gasta un carácter. Los términos (actualizados el 25 de febrero de 2025) dicen que, entre tú y Descript, el Output es tuyo en la medida en que la ley lo proteja, que el copyright de ese Output puede no estar claro, y que el uso puede quedar limitado por el plan. No hay URL de afiliado de Descript en el catálogo: el enlace de la ficha es el oficial, https://www.descript.com",
            ],
          },
        ],
        faq: [
          {
            q: "¿Por cuál empiezo?",
            a: "Si el guion ya está cerrado y necesitas el archivo de la locución, elevenlabs-primer-voiceover. Si la locución tiene que nacer dentro del vídeo o del episodio que ya montas en Descript, la ayuda Generate text-to-speech audio. Si el episodio ya está grabado, descript-editar-podcast: cortar esa toma es otro trabajo.",
          },
          {
            q: "¿Descript usa otra voz distinta de ElevenLabs?",
            a: "La ayuda de Descript dice que la síntesis usa tres modelos de ElevenLabs: Multilingual v2, v3 y v4. Las voces de stock incluyen una lista Recommended de Descript y voces de la comunidad de ElevenLabs, que su dueño puede retirar. Esta página no compara la calidad de una toma: hay que generarla y oírla. Lo que cambia es el sitio de trabajo: archivo suelto en ElevenLabs, o voz dentro del proyecto en Descript.",
          },
          {
            q: "¿Cuál es más barato?",
            a: "Esta página no elige un ganador de precio. El 21 de diciembre de 2026, ElevenLabs publicaba Free a 0 USD con 10.000 créditos y Starter a 6 USD al mes, con 1 crédito por carácter en la web. Descript publicaba Free a 0 USD, Hobbyist a 24 USD al mes o 16 USD al mes en anual, y el texto a voz como Limited en Free. Descript no publica en la ayuda de créditos cuántos AI credits gasta un carácter. Vuelve a leer elevenlabs.io/pricing y descript.com/pricing antes de encargar un volumen: las cifras cambian.",
          },
          {
            q: "¿Puedo publicar la locución en un vídeo de cliente?",
            a: "En ElevenLabs, la ayuda de publicación dice que el plan gratuito no sirve para uso comercial y pide atribución si publicas ese audio, y que los planes de pago incluyen licencia comercial fuera de Beta Services. En Descript, los términos dejan el Output en tus manos en la medida en que la ley lo proteja, avisan de que el copyright puede no estar claro y remiten a los límites del plan. La tabla de precios marca el texto a voz del plan Free como Limited. Lee elevenlabs.io y descript.com/terms antes de entregar el archivo. Un clon, en Descript, exige el consentimiento grabado de la persona.",
          },
        ],
      },
      en: {
        title: "ElevenLabs vs Descript for a voiceover (2026)",
        excerpt:
          "Both can read a script aloud. ElevenLabs generates the audio in Text to Speech and you download it. Descript generates the same kind of voice inside the project, with ElevenLabs models, and keeps the cut, the video and the export in the same place.",
        verdict:
          "For a voiceover whose deliverable is the audio — a locked script, one voice, a file you then lay on the clip — ElevenLabs. The Text to Speech product guide asks you to paste the text, pick the voice, adjust if needed and press Generate. The flow is elevenlabs-primer-voiceover. For a voiceover that has to live inside a video or an episode you already edit as text — the script is written in the project, or a recorded take is replaced by a voice — Descript. The Generate text-to-speech audio help (help.descript.com) says Descript uses three ElevenLabs models: Multilingual v2, ElevenLabs v3 and ElevenLabs v4. If the episode is already recorded and the job is cutting tangents, the flow is descript-editar-podcast: the voice already exists. Neither one edits the clip: the ElevenLabs MP3 is placed in the editor, and in Descript the edit is the project itself.",
        rows: [
          {
            label: "Best for",
            values: [
              "A voiceover from a script, when the audio file is the deliverable. The Text to Speech page (elevenlabs.io) names video voiceovers, audiobooks and podcast narration. elevenlabs-primer-voiceover assumes a 30–60 s script and a library voice",
              "A voiceover that is generated and placed in the same project where you edit the video or the audio. The text-to-speech help generates speech from the script with a stock voice or your own clone. descript-editar-podcast covers the other case: an episode already recorded, cut in the text and exported as MP3 or WAV",
            ],
          },
          {
            label: "Where you make it",
            values: [
              "Web at elevenlabs.io, in Text to Speech. The catalog card lists web and API. elevenlabs-primer-voiceover stays on the web synthesis page and leaves out Voice Cloning, Studio and the API",
              "Web at descript.com. The card also lists macOS and Windows. The text-to-speech help works inside the composition: Add speaker, Write mode and Done writing",
            ],
          },
          {
            label: "How the voice is made",
            values: [
              "Paste the script, pick the voice, pick the model and press Generate. The product guide ranks the weight this way: voice first, then model, then settings. On the website, the pricing FAQ says every model costs 1 credit per character. The audio language comes from the text; the product guide says the accent comes from the voice, and asks for a native voice for that language",
              "Assign a Speaker with a voice, type the script in Write mode and, when you press Done writing, Descript generates speech for the whole script. With several speakers, select the text, press @ and assign the Speaker. On v3 or v4 you can add tone tags; the help says Multilingual v2 does not support them. Generated speech is not edited on the timeline until you convert it to a standard audio layer",
            ],
          },
          {
            label: "Voices and models",
            values: [
              "The product guide lists Default Voices, Voice Library, Voice Design, Instant Voice Cloning and Professional Voice Cloning. For a given language it asks for a native voice: an English voice reading French tends to keep the English accent. Models documented in that guide: Eleven v4 (90+ languages, up to 100,000 characters), Eleven v3 (70+ languages, 5,000 characters), Multilingual v2 (29 languages, 10,000 characters, the most stable on long-form) and Flash v2.5. elevenlabs-primer-voiceover starts from a library voice, without cloning",
              "The Stock AI voices help separates Recommended speakers, Descript’s short list, and ElevenLabs community voices. A community voice can be removed by its owner; for repeated use, the help asks for a Recommended voice. The pricing table (21 December 2026) marks Stock AI speakers as Limited on Free, 25+ on Hobbyist and Creator, and 60+ on Business. The model is chosen in App Settings > AI models > AI speech and applies across projects. A custom clone needs a recorded consent statement, in English, even when the audio will be in another language",
            ],
          },
          {
            label: "Spanish voiceover",
            values: [
              "The Text to Speech documentation lists, for Multilingual v2, Spanish (Spain, Mexico). That Multilingual v2 list has 29 languages. Flash v2.5 documents 32. Eleven v4 documents 90+ languages and Eleven v3, 70+. The product guide asks for a native voice for the script language. This page does not score the accent: you have to hear the take",
              "The Generate text-to-speech audio help lists the supported languages and, for Spanish, only Spanish (US). It asks for a voice whose language tag matches the script: if they do not match, audio may still generate and sound less natural. A voiceover that needs Spain Spanish falls outside that published list",
            ],
          },
          {
            label: "If a recording already exists",
            values: [
              "Text to Speech reads a text. The documentation cited here does not describe replacing a sentence already recorded inside an episode. If the take exists and needs cutting, that job is not this generation",
              "Convert to AI speech changes the voice of a take and keeps the same words; it spends AI credits, and the help asks you to do it early, before cuts and layers pile up. Regenerate, to change what was said, needs an authorized clone, supports English audio only and caps the replacement at 1,200 characters. descript-editar-podcast uses a re-record or a one-line patch, and keeps the episode cut in the text",
            ],
          },
          {
            label: "First flow",
            values: [
              "elevenlabs-primer-voiceover (15 min): a 4–6 sentence script, Text to Speech, a library voice, Eleven v3 or Multilingual v2, 2–3 takes, rewrite the line that fails and download the MP3 to hear it over the clip. The tutorial is from September 2026 and still names those two models; the current guide also documents Eleven v4",
              "To generate the voiceover inside the project: the text-to-speech help, a Speaker with a voice, Write mode, Done writing, then listen. For an episode already recorded: descript-editar-podcast (25 min), transcript, text cuts, filler words, Studio Sound and export MP3 or WAV. That tutorial points to elevenlabs-primer-voiceover when the voice does not exist yet",
            ],
          },
          {
            label: "Plan, usage and license",
            values: [
              "Prices read on 21 December 2026 at elevenlabs.io/pricing, excluding tax. Free: $0 a month, 10,000 credits. Starter: $6 a month on monthly billing, 30,000 credits and a Commercial License; the $1 first month is a one-time offer. Creator: $22 and 121,000 credits. Pro: $99 and 600,000 credits. The FAQ on that page says Text to Speech on the website costs 1 credit per character, and that one generation can run to 10,000 characters on Eleven v4 and 5,000 on the other models. The help article Can I publish the content I generate on the platform? says the free plan does not include a commercial license, that publishing on Free requires attributing elevenlabs.io or 11.ai in the title, and that paid plans include a commercial license if you are not using Beta Services. Audio generated during a paid subscription can be used commercially afterwards, according to that same article. The catalog has an ElevenLabs affiliate link; this page does not copy it",
              "Prices read on 21 December 2026 at descript.com/pricing. Free: $0, no credit card according to the FAQ. Hobbyist: $24 per person per month, or $16 a month when billed yearly. Creator: $35 a month, or $24 on annual billing. Business: $65 a month, or $50 on annual billing. Enterprise: price on request. The table marks Text-to-speech, Custom voice clones and Regenerate as Limited on Free and Included from Hobbyist. Free includes 60 media minutes a month and 100 one-time AI credits. The credits help says AI speech spends AI credits, that a longer text-to-speech output spends more, and that the model changes the cost; it does not publish how many credits one character spends. The terms (updated 25 February 2025) say that, as between you and Descript, you own the Output to the extent the law protects it, that copyright in that Output may be unclear, and that use may be limited by the plan. There is no Descript affiliate URL in the catalog: the card links to the official site, https://www.descript.com",
            ],
          },
        ],
        faq: [
          {
            q: "Which one do I start with?",
            a: "If the script is already locked and you need the voiceover file, elevenlabs-primer-voiceover. If the voiceover has to be born inside the video or the episode you already assemble in Descript, the Generate text-to-speech audio help. If the episode is already recorded, descript-editar-podcast: cutting that take is a different job.",
          },
          {
            q: "Does Descript use a different voice from ElevenLabs?",
            a: "Descript’s help says synthesis uses three ElevenLabs models: Multilingual v2, v3 and v4. Stock voices include a Descript Recommended list and ElevenLabs community voices, which the owner can remove. This page does not compare the quality of a take: generate it and listen. What changes is the place of work: a standalone file in ElevenLabs, or the voice inside the project in Descript.",
          },
          {
            q: "Which one is cheaper?",
            a: "This page does not pick a price winner. On 21 December 2026, ElevenLabs listed Free at $0 with 10,000 credits and Starter at $6 a month, with 1 credit per character on the website. Descript listed Free at $0, Hobbyist at $24 a month or $16 a month on annual billing, and text-to-speech as Limited on Free. Descript does not publish, in the credits help, how many AI credits one character spends. Read elevenlabs.io/pricing and descript.com/pricing again before you commission a volume: the figures change.",
          },
          {
            q: "Can I publish the voiceover in a client video?",
            a: "On ElevenLabs, the publishing help says the free plan cannot be used commercially and asks for attribution if you publish that audio, and that paid plans include a commercial license outside Beta Services. On Descript, the terms leave the Output with you to the extent the law protects it, warn that copyright may be unclear and point to the plan limits. The pricing table marks text-to-speech on the Free plan as Limited. Read elevenlabs.io and descript.com/terms before you hand over the file. A clone, on Descript, needs the person’s recorded consent.",
          },
        ],
      },
    },
  },
];

export function getComparison(slug: string) {
  return comparisons.find((comparison) => comparison.slug === slug);
}
