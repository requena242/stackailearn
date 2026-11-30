import { tutorialHero } from "@/content/media";
import type { Tutorial } from "@/types/content";

const slug = "v0-primer-prototipo";

const firstPrompt = `Create a modern task management dashboard with a sidebar, task list, and add task form. Use sample tasks. No login and no database yet. Use Next.js, TypeScript, Tailwind CSS, and shadcn/ui.`;

export const v0PrimerPrototipo: Tutorial = {
  id: slug,
  slug,
  category: "code",
  level: "beginner",
  estimatedTime: 20,
  publishedAt: "2026-11-30",
  lastUpdated: "2026-11-30",
  toolsUsed: ["v0"],
  relatedTutorials: [
    "lovable-primera-app",
    "cursor-como-ide-con-ia",
    "cursor-repo-existente",
  ],
  tags: ["v0", "ui", "nextjs", "design-mode", "publish"],
  hero: tutorialHero(slug, {
    es: {
      alt: "Chat de v0 con el prompt del dashboard a la izquierda y la preview del prototipo a la derecha",
      caption:
        "El entregable de este flujo es la preview en el sandbox y, al publicar, la URL de producción en Vercel.",
      hint:
        "Hero 1600×900: v0.app con el chat a la izquierda, la pestaña Preview de un dashboard de tareas (barra lateral, lista y formulario) a la derecha y Publish en la cabecera del chat.",
    },
    en: {
      alt: "v0 chat with the dashboard prompt on the left and the prototype preview on the right",
      caption:
        "The deliverable of this flow is the sandbox preview and, once you publish, the production URL on Vercel.",
      hint:
        "Hero 1600×900: v0.app with the chat on the left, the Preview tab of a task dashboard (sidebar, list and form) on the right and Publish in the chat header.",
    },
  }),
  copy: {
    es: {
      title: "v0: primer prototipo de UI",
      metaTitle: "v0: primer prototipo de UI",
      metaDescription:
        "Chat nuevo en v0.app, prompt de UI sin login ni base de datos, un cambio, Design Mode, la pestaña Code y Publish a una URL de Vercel.",
      excerpt:
        "El quickstart de v0, parado en la UI: el prompt del dashboard, un cambio, Design Mode y Publish. La URL de producción sale en Vercel.",
      intro:
        "v0 (v0.app, de Vercel) genera una app que se puede recorrer desde un prompt y la publica en Vercel. Este flujo sigue el quickstart en https://v0.app/docs/quickstart y se queda en el primer tramo de la guía full-stack: la UI. Los datos van en un prompt posterior. https://v0.app/docs/full-stack-apps. El ejemplo es un dashboard de tareas con barra lateral, lista y formulario, con tareas de muestra. Puedes cambiar la idea en cualquier paso. Si la web ya es un repositorio, el mapa es cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo). Si la duda es v0 o Lovable para la UI, sigue en v0-vs-lovable-ui (/compare/v0-vs-lovable-ui).",
      problem:
        "Un primer prompt con login y base de datos mete de golpe la capa de datos que la guía full-stack deja para después. La pestaña Preview corre la app en un Vercel Sandbox, y la URL de producción aparece al pulsar Publish. Design Mode solo está en la preview más reciente y en la última versión del chat. Con GitHub conectado, Publish crea o reutiliza un pull request y lo fusiona en la rama base. El primer prototipo deja el prompt en la UI, lee la preview, revisa el diff y publica esa versión.",
      whatYouWillLearn: [
        "Dejar por escrito la pantalla y cerrar el primer prompt sin login ni base de datos",
        "Entrar en v0.app y abrir un chat nuevo",
        "Enviar el prompt y revisar la preview en el sandbox",
        "Pedir un solo cambio y leer la versión nueva",
        "Ajustar un elemento en Design Mode y confirmarlo con Apply",
        "Revisar un archivo en Code y el diff del mensaje",
        "Publicar en la URL de producción de Vercel y distinguirla de la preview",
      ],
      prerequisites: [
        "Cuenta con sesión iniciada en https://v0.app. El quickstart empieza así: entrar y abrir un chat nuevo. Hace falta conexión. Guía: https://v0.app/docs/quickstart. La FAQ de requisitos está en https://v0.app/docs/faqs",
        "Una nota con la pantalla, para quién es y qué queda fuera de esta versión. La guía full-stack empieza por la UI y añade los datos en otro prompt: https://v0.app/docs/full-stack-apps",
        "El plan Free tiene un límite de 7 mensajes al día. La tabla de planes está en https://v0.app/docs/pricing y la oferta vigente de créditos, en https://v0.app/pricing. Si la pantalla ya vive en un repo, abre antes cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo)",
      ],
      steps: [
        {
          title: "Anota la pantalla y deja login y datos para después",
          content:
            "Antes de enviar, escribe tres líneas: qué pantalla es, quién la usa y qué acción hace en ella. La guía de prompting pide ser concreto y partir el trabajo. Página: https://v0.app/docs/text-prompting.\n\nLa guía full-stack llama a este tramo Start with UI y da esta frase: Create a modern task management dashboard with a sidebar, task list, and add task form. El tramo siguiente, Add data layer, es otro prompt: tablas, rutas y, si hace falta, autenticación. https://v0.app/docs/full-stack-apps.\n\nEl prompt del paso 3 usa esa frase y añade dos cierres de este flujo: tareas de muestra, y sin login ni base de datos en esta versión. El stack que la misma guía señala como el de resultados más fiables es Next.js; la guía de capturas añade Tailwind CSS y shadcn/ui. https://v0.app/docs/screenshots.",
          whatYouShouldSee:
            "Una nota con la pantalla, quién la usa y la línea de cierre sin login ni base de datos. v0 todavía sin enviar.",
          tip: "Si el encargo ya es un repo, o la duda es v0 o Lovable, abre cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo) y v0-vs-lovable-ui (/compare/v0-vs-lovable-ui) antes de generar.",
          imageDescription:
            "Nota con la pantalla, el usuario y la línea sin login ni base de datos, junto a v0.app sin enviar.",
        },
        {
          title: "Entra en v0.app y abre un chat nuevo",
          content:
            "Entra en https://v0.app e inicia sesión. El quickstart sigue con un chat nuevo o un proyecto. Para este prototipo, abre un chat nuevo y escribe el prompt ahí. Empezar de cero es ese gesto: un chat nuevo y el prompt. https://v0.app/docs/quickstart y https://v0.app/docs/faqs.\n\nGenerar gasta el cupo de mensajes y, cuando la generación va a créditos de v0, el saldo de créditos. En el plan Free el límite diario es de 7 mensajes. Al agotar los créditos, la generación se para. La tabla y el detalle del saldo están en https://v0.app/docs/pricing. Tu uso está en https://v0.app/settings/usage.\n\nLa FAQ avisa de que los fallos del agente pueden consumir créditos. Si una generación se corta, el arreglo de este flujo es un mensaje corto con lo que falta, cuando el cupo lo permita.",
          whatYouShouldSee:
            "v0.app con la sesión iniciada y un chat nuevo, con el campo del prompt vacío.",
          warning:
            "Este flujo espera un chat nuevo. Importar un GitHub o un ZIP es otro camino, descrito en https://v0.app/docs/github.",
          imageDescription:
            "v0.app con la sesión iniciada y un chat nuevo, antes de pegar el prompt.",
        },
        {
          title: "Envía el prompt y revisa la preview",
          content:
            "Pega el prompt y envíalo. v0 genera la app. La primera respuesta es la que monta el proyecto. Cuando termina, abre la pestaña Preview de la barra de preview: ahí corre la app, servida por el dev server del sandbox.\n\nEl sandbox es una máquina aislada de Vercel Sandbox. Sustituye a la preview antigua en el navegador, que no ejecutaba código de servidor ni rutas API. Cada chat con VM tiene el suyo, y esa máquina no es el despliegue de producción. https://v0.app/docs/sandbox.\n\nRecorre la preview: la barra lateral, la lista de tareas de muestra y el formulario. Si falta una de las tres, el siguiente mensaje nombra la pieza y el sitio.\n\nPuedes dejar en cola hasta 10 prompts. Salen en orden al acabar la generación en curso, y puedes reordenarlos, editarlos o quitarlos antes de que corran. En este flujo se envía uno y se mira la preview. https://v0.app/docs/text-prompting.",
          whatYouShouldSee:
            "La pestaña Preview con el dashboard en marcha: barra lateral, lista de tareas de muestra y formulario para añadir una tarea.",
          code: { language: "text", content: firstPrompt },
          warning:
            "La preview del sandbox y la URL de producción son dos momentos. La segunda espera a Publish.",
          proTip:
            "Si partes de un mockup, súbelo con el icono de adjunto o arrástralo al chat. v0 lee el layout de la captura. https://v0.app/docs/screenshots. Import from Figma está en los planes de pago: https://v0.app/docs/figma.",
          imageDescription:
            "Pestaña Preview del dashboard de tareas, con barra lateral, lista de muestra y formulario.",
        },
        {
          title: "Pide un solo cambio",
          content:
            "Un cambio, y otra mirada a la preview. La guía de texto usa este seguimiento para una lista de tareas:\n\nAdd search functionality and pagination to the task list.\n\nhttps://v0.app/docs/text-prompting.\n\nAl actualizar el código, v0 crea una versión nueva. Los controles de versión van en el mensaje generado: inspeccionar la versión, ver su diff o restaurar una generación anterior. Restaurar crea una versión nueva y última con el código restaurado, para que el historial siga en línea. Al publicar se usa la última versión. https://v0.app/docs/versions.\n\nSi el buscador no filtra las tareas de muestra, dilo en el mensaje siguiente con el sitio y el fallo. La misma guía pide partir el trabajo y concretar.",
          whatYouShouldSee:
            "La preview con un buscador sobre la lista, y una versión nueva en el mensaje que acaba de generar.",
          warning:
            "El segundo cambio espera a que el primero se vea en Preview. Una cola lanza los prompts en orden, sin esa pausa.",
          imageDescription:
            "Preview del dashboard con un campo de búsqueda encima de la lista de tareas.",
        },
        {
          title: "Ajusta un elemento en Design Mode",
          content:
            "Para un retoque visual, señala el elemento. En la barra de preview, abre Design Mode. El quickstart llama a ese control Design tab; la guía de Design Mode, Design Mode button. https://v0.app/docs/quickstart y https://v0.app/docs/design-mode.\n\nEl cursor pasa a ser una herramienta de selección. Al pasar sobre la app se resaltan los elementos. Haz clic en la barra lateral. El panel muestra, entre otros, Background. Cambia el color de fondo. El retoque se ve en la preview y queda pendiente hasta Apply. Design Mode detecta Tailwind CSS y ofrece valores compatibles cuando el proyecto los tiene.\n\nCuando el color sea el que quieres, pulsa Apply en el panel. v0 envía el cambio al chat y genera una versión nueva del proyecto, con el código actualizado. Esa versión se puede revisar en el diff, seguir o restaurar como cualquier otra.\n\nDesign Mode está en los chats con el runtime de preview más reciente y en la última versión del chat. En un chat de solo lectura y en el viewport móvil no está. Para alternar entre seleccionar y usar la app, el control es Inspect, o Cmd + I en macOS y Ctrl + I en Windows y Linux. Escape quita la selección. Si sales con ediciones sin Apply, v0 avisa.",
          whatYouShouldSee:
            "La barra lateral con el fondo nuevo y, tras Apply, una versión nueva del chat.",
          tip: "Un texto corto (un título, una etiqueta) se cambia con el control Content del mismo panel, y también se confirma con Apply.",
          imageDescription:
            "Design Mode con la barra lateral seleccionada, el control Background en el panel y Apply visible.",
        },
        {
          title: "Revisa Code y el diff del mensaje",
          content:
            "Antes de Publish, mira el código que va a salir. En la barra de preview, abre la pestaña Code. El árbol lista los archivos. Abre uno de la interfaz y léelo. Copy file contents y Download file están a la derecha de la cabecera del archivo. https://v0.app/docs/code-editing.\n\nEn el mensaje de la última versión, abre la pestaña Diff. Es de solo lectura. Ahí está el cambio de esa versión. Si una línea no encaja, selecciona los números de línea y usa + para añadirla como contexto del próximo prompt, con un comentario opcional. El comentario no se envía solo: hay que escribir el prompt y enviarlo.\n\nLa FAQ de uso comercial dice que Vercel no es dueño del código generado a partir de tus consultas, y que el resultado puede coincidir con el de otros usuarios, estar incompleto o tener bugs. Tú decides si sirve para un uso comercial. https://v0.app/docs/faqs.",
          whatYouShouldSee:
            "La pestaña Code con un archivo de la interfaz abierto, y la pestaña Diff del último mensaje con el cambio de esa versión.",
          warning:
            "Publish usa la última versión. Si el diff no es el que quieres, restaura antes desde los controles de versión del mensaje.",
          imageDescription:
            "Pestaña Code con el árbol de archivos y la pestaña Diff del último mensaje.",
        },
        {
          title: "Publica en la URL de producción",
          content:
            "Pulsa Publish, en la cabecera del chat. La FAQ lo sitúa arriba a la derecha. En la primera publicación el flujo pide esto:\n\n1. Confirma el nombre del proyecto de Vercel si el chat aún no tiene uno.\n2. Elige la visibilidad. Las opciones dependen del plan del equipo y de la protección de despliegue.\n3. Confirma el dominio vercel.app que propone el paso, o elige uno ya conectado.\n4. Si aparece Commerce mode, este prototipo no usa Stripe ni Shopify: sigue sin reclamar un sandbox de pruebas.\n5. Pulsa Publish y espera el despliegue de producción.\n\nhttps://v0.app/docs/deployments y https://v0.app/docs/quickstart.\n\nCada proyecto de Vercel tiene una URL de producción estable. La tarjeta de despliegue muestra el avance y, al terminar, enlaza el sitio desplegado. Sin GitHub, v0 despliega el código actual del chat en el proyecto de Vercel conectado. https://v0.app/docs/faqs.\n\nLos cambios posteriores se publican con Publish y luego Publish Changes, sobre la misma URL. Con GitHub conectado, Publish crea o reutiliza el pull request, lo fusiona en la rama base y espera el deploy de producción. Si el repo exige checks o reviews, el merge espera a cumplirlos. Para este primer prototipo, el camino es el chat sin GitHub.",
          whatYouShouldSee:
            "La tarjeta de despliegue en estado final, con enlace al sitio desplegado en el dominio vercel.app que confirmaste.",
          warning:
            "Con GitHub conectado, Publish fusiona en la rama base. El camino de este prototipo es publicar el chat directo, sin ese repositorio.",
          proTip:
            "Un dominio propio se añade en el paso Domains de la primera publicación, o en Project menu ... → Settings → Domains. https://v0.app/docs/deployments. Si el build falla, la tarjeta ofrece Fix with v0 o Fix Build.",
          imageDescription:
            "Tarjeta de despliegue terminada, con el enlace al sitio en un dominio vercel.app y Publish en la cabecera.",
        },
      ],
      realUseCases: [
        {
          title: "Dashboard interno con datos de muestra",
          body: "El ejemplo de Start with UI: barra lateral, lista de tareas y formulario. Las tareas son de muestra. Login y base de datos quedan para el prompt de Add data layer.",
        },
        {
          title: "Landing a partir de un prompt del quickstart",
          body: "Otro arranque documentado: una landing de un producto con hero y una sección de precios de ese producto. Los importes de esa sección son el contenido que pides en el prompt. https://v0.app/docs/quickstart.",
        },
        {
          title: "La misma pantalla a partir de una captura",
          body: "Sube el mockup con el icono de adjunto o arrástralo al chat, y añade una frase con el comportamiento que la imagen no enseña. v0 parte de shadcn/ui. https://v0.app/docs/screenshots.",
        },
      ],
      commonMistakes: [
        {
          title: "Pedir login y base de datos en el primer prompt",
          body: "La guía full-stack separa Start with UI y Add data layer. El segundo prompt es el de tablas y, si hace falta, autenticación. https://v0.app/docs/full-stack-apps.",
        },
        {
          title: "Compartir la preview del sandbox",
          body: "La pestaña Preview es la app en el sandbox de ese chat. La URL de producción es la del proyecto de Vercel, y sale en la tarjeta de despliegue después de Publish. https://v0.app/docs/sandbox.",
        },
        {
          title: "Abrir Design Mode en una versión vieja o en el móvil",
          body: "Design Mode está en el runtime de preview más reciente y en la última versión del chat. En un chat de solo lectura y en el viewport móvil no está. https://v0.app/docs/design-mode.",
        },
        {
          title: "Publicar con GitHub conectado sin mirar la rama base",
          body: "Con GitHub, Publish fusiona el pull request en la rama base. Los checks y las reviews obligatorias se cumplen en GitHub. Sin GitHub, Publish despliega el chat en el proyecto de Vercel. https://v0.app/docs/deployments.",
        },
      ],
      conclusion:
        "El primer prototipo en v0 anota la pantalla, abre un chat en v0.app, pega el prompt de UI con tareas de muestra, pide un cambio, confirma un retoque con Apply, lee Code y el diff, y publica en la URL de producción de Vercel. La preview del sandbox y esa URL son dos momentos. Si la duda es el repo o el chat, sigue cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo). Si la duda es v0 o Lovable, sigue v0-vs-lovable-ui (/compare/v0-vs-lovable-ui).",
      nextSteps: [
        "Para elegir v0 o Cursor según si todavía no hay repositorio, abre cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo). Para v0 o Lovable en la capa de UI, abre v0-vs-lovable-ui (/compare/v0-vs-lovable-ui).",
        "Login y datos van en un prompt aparte. La guía lo llama Add data layer: https://v0.app/docs/full-stack-apps. Las integraciones (Supabase, Neon, Upstash, Blob) están en Project menu ... → Settings → Integrations.",
        "El repositorio se crea en Project menu ... → Settings → GitHub. A partir de ese repo, el flujo del catálogo es cursor-repo-existente (/tutorials/cursor-repo-existente) y el método de alcance y diff, cursor-como-ide-con-ia (/tutorials/cursor-como-ide-con-ia).",
        "La primera app en Lovable, si el encargo es una app publicada desde el chat, está en lovable-primera-app (/tutorials/lovable-primera-app).",
        "Ficha de la herramienta: /tools/v0/.",
      ],
      takeaway:
        "Nota de la pantalla → chat nuevo en v0.app → prompt de UI con tareas de muestra → un cambio → Design Mode y Apply → Code y Diff → Publish → Publish Changes cuando la preview ya no coincide con la URL de producción.",
    },
    en: {
      title: "v0: first UI prototype",
      metaTitle: "v0: first UI prototype",
      metaDescription:
        "A new chat on v0.app, a UI prompt with no login or database, one change, Design Mode, the Code tab and Publish to a Vercel URL.",
      excerpt:
        "v0's quickstart, stopped at the UI: the dashboard prompt, one change, Design Mode and Publish. The production URL lands on Vercel.",
      intro:
        "v0 (v0.app, from Vercel) generates an app you can click through from a prompt and publishes it on Vercel. This flow follows the quickstart at https://v0.app/docs/quickstart and stays on the first stretch of the full-stack guide: the UI. Data goes in a later prompt. https://v0.app/docs/full-stack-apps. The example is a task dashboard with a sidebar, a list and a form, using sample tasks. Swap in your own idea at any step. If the site is already a repository, the map is cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo). If the question is v0 or Lovable for UI, continue at v0-vs-lovable-ui (/compare/v0-vs-lovable-ui).",
      problem:
        "A first prompt with login and a database pulls in the data layer the full-stack guide leaves for later. The Preview tab runs the app in a Vercel Sandbox, and the production URL appears when you click Publish. Design Mode is only on the latest preview and the latest chat version. With GitHub connected, Publish creates or reuses a pull request and merges it into the base branch. The first prototype keeps the prompt on the UI, reads the preview, reviews the diff and publishes that version.",
      whatYouWillLearn: [
        "Write the screen down and close the first prompt without login or a database",
        "Sign in at v0.app and open a new chat",
        "Send the prompt and review the preview in the sandbox",
        "Ask for one change and read the new version",
        "Tweak one element in Design Mode and confirm it with Apply",
        "Review a file in Code and the message diff",
        "Publish to the Vercel production URL and tell it apart from the preview",
      ],
      prerequisites: [
        "An account signed in at https://v0.app. The quickstart starts there: sign in and open a new chat. It needs a connection. Guide: https://v0.app/docs/quickstart. The requirements FAQ is at https://v0.app/docs/faqs",
        "A note with the screen, who uses it and what stays out of this version. The full-stack guide starts with the UI and adds data in another prompt: https://v0.app/docs/full-stack-apps",
        "The Free plan has a daily limit of 7 messages. The plan table is at https://v0.app/docs/pricing and the current credit offer is at https://v0.app/pricing. If the screen already lives in a repo, open cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo) first",
      ],
      steps: [
        {
          title: "Write the screen down and leave login and data for later",
          content:
            "Before you send, write three lines: what the screen is, who uses it and what they do on it. The prompting guide asks you to be specific and to split the work. Page: https://v0.app/docs/text-prompting.\n\nThe full-stack guide calls this stretch Start with UI and gives this sentence: Create a modern task management dashboard with a sidebar, task list, and add task form. The next stretch, Add data layer, is another prompt: tables, routes and, if you need it, authentication. https://v0.app/docs/full-stack-apps.\n\nThe prompt in step 3 uses that sentence and adds two closes for this flow: sample tasks, and no login or database in this version. The stack that same guide calls the most reliable is Next.js; the screenshots guide adds Tailwind CSS and shadcn/ui. https://v0.app/docs/screenshots.",
          whatYouShouldSee:
            "A note with the screen, who uses it and the closing line with no login or database. v0 with nothing sent yet.",
          tip: "If the job is already a repo, or the question is v0 or Lovable, open cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo) and v0-vs-lovable-ui (/compare/v0-vs-lovable-ui) before you generate.",
          imageDescription:
            "Note with the screen, the user and the line with no login or database, next to v0.app before send.",
        },
        {
          title: "Open v0.app and start a new chat",
          content:
            "Go to https://v0.app and sign in. The quickstart continues with a new chat or a project. For this prototype, open a new chat and type the prompt there. Starting from scratch is that gesture: a new chat and the prompt. https://v0.app/docs/quickstart and https://v0.app/docs/faqs.\n\nGenerating uses the message allowance and, when the generation is billed to v0 credits, the credit balance. On the Free plan the daily limit is 7 messages. When credits run out, generation pauses. The table and the balance detail are at https://v0.app/docs/pricing. Your usage is at https://v0.app/settings/usage.\n\nThe FAQ warns that agent failures can consume credits. If a generation stops, the fix in this flow is a short message that names what is missing, once the allowance allows it.",
          whatYouShouldSee:
            "v0.app signed in, with a new chat and an empty prompt field.",
          warning:
            "This flow waits on a new chat. Importing a GitHub repo or a ZIP is a different path, described at https://v0.app/docs/github.",
          imageDescription:
            "v0.app signed in, with a new chat, before the prompt is pasted.",
        },
        {
          title: "Send the prompt and review the preview",
          content:
            "Paste the prompt and send it. v0 generates the app. The first reply is the one that sets the project up. When it finishes, open the Preview tab in the preview toolbar: the app runs there, served by the sandbox dev server.\n\nThe sandbox is an isolated Vercel Sandbox machine. It replaces the older in-browser preview, which could not run server code or API routes. Each VM-backed chat has its own, and that machine is not the production deployment. https://v0.app/docs/sandbox.\n\nClick through the preview: the sidebar, the sample task list and the form. If one of the three is missing, the next message names the piece and the place.\n\nYou can queue up to 10 prompts. They run in order when the current generation finishes, and you can reorder, edit or remove them before they run. This flow sends one and looks at the preview. https://v0.app/docs/text-prompting.",
          whatYouShouldSee:
            "The Preview tab with the dashboard running: sidebar, sample task list and a form to add a task.",
          code: { language: "text", content: firstPrompt },
          warning:
            "The sandbox preview and the production URL are two moments. The second waits for Publish.",
          proTip:
            "If you start from a mockup, upload it with the attachment icon or drag it into the chat. v0 reads the screenshot layout. https://v0.app/docs/screenshots. Import from Figma is on paid plans: https://v0.app/docs/figma.",
          imageDescription:
            "Preview tab of the task dashboard, with a sidebar, a sample list and a form.",
        },
        {
          title: "Ask for one change",
          content:
            "One change, then another look at the preview. The text guide uses this follow-up for a task list:\n\nAdd search functionality and pagination to the task list.\n\nhttps://v0.app/docs/text-prompting.\n\nWhen v0 updates the code, it creates a new version. Version controls sit on the generated message: inspect the version, view its diff or restore an earlier generation. Restoring creates a new, latest version from the restored code, so the history stays linear. Publishing uses the latest version. https://v0.app/docs/versions.\n\nIf the search field does not filter the sample tasks, say so in the next message with the place and the failure. The same guide asks you to split the work and be specific.",
          whatYouShouldSee:
            "The preview with a search field above the list, and a new version on the message that just finished.",
          warning:
            "The second change waits until the first one is visible in Preview. A queue runs prompts in order, without that pause.",
          imageDescription:
            "Dashboard preview with a search field above the task list.",
        },
        {
          title: "Tweak one element in Design Mode",
          content:
            "For a visual tweak, point at the element. In the preview toolbar, open Design Mode. The quickstart calls that control Design tab; the Design Mode guide calls it the Design Mode button. https://v0.app/docs/quickstart and https://v0.app/docs/design-mode.\n\nThe cursor becomes a selection tool. Hovering the app highlights elements. Click the sidebar. The panel includes Background, among other controls. Change the background color. The tweak shows in the preview and stays pending until Apply. Design Mode detects Tailwind CSS and offers compatible values when the project defines them.\n\nWhen the color is the one you want, click Apply in the panel. v0 sends the change to the chat and generates a new version of the project, with the code updated. You can review that version in the diff, keep going or restore it like any other edit.\n\nDesign Mode is available on chats that use the latest preview runtime, and on the latest version of the chat. It is not available on a read-only chat or a mobile viewport. To switch between selecting and using the app, the control is Inspect, or Cmd + I on macOS and Ctrl + I on Windows and Linux. Escape deselects. If you leave with unapplied edits, v0 warns you.",
          whatYouShouldSee:
            "The sidebar with the new background and, after Apply, a new chat version.",
          tip: "Short copy (a title, a label) changes with the Content control in the same panel, and it is confirmed with Apply too.",
          imageDescription:
            "Design Mode with the sidebar selected, the Background control in the panel and Apply visible.",
        },
        {
          title: "Review Code and the message diff",
          content:
            "Before Publish, look at the code that is about to ship. In the preview toolbar, open the Code tab. The tree lists the files. Open one from the interface and read it. Copy file contents and Download file sit at the right of the file header. https://v0.app/docs/code-editing.\n\nOn the message for the latest version, open the Diff tab. It is read-only. That is the change for that version. If a line is off, select the line numbers and use + to add it as context for the next prompt, with an optional comment. The comment does not send on its own: you still write the prompt and send it.\n\nThe commercial-use FAQ says Vercel does not own the code generated from your queries, and that the result may match another user's output, be incomplete or contain bugs. You decide whether it is fit for commercial use. https://v0.app/docs/faqs.",
          whatYouShouldSee:
            "The Code tab with an interface file open, and the Diff tab of the latest message showing that version's change.",
          warning:
            "Publish uses the latest version. If the diff is not the one you want, restore first from the version controls on the message.",
          imageDescription:
            "Code tab with the file tree and the Diff tab of the latest message.",
        },
        {
          title: "Publish to the production URL",
          content:
            "Click Publish, in the chat header. The FAQ places it at the top right. On the first publish the flow asks for this:\n\n1. Confirm the Vercel project name if the chat does not have one yet.\n2. Choose the visibility. The options depend on the team plan and deployment protection.\n3. Confirm the vercel.app domain the step suggests, or pick one already connected.\n4. If Commerce mode appears, this prototype does not use Stripe or Shopify: continue without claiming a test sandbox.\n5. Click Publish and wait for the production deployment.\n\nhttps://v0.app/docs/deployments and https://v0.app/docs/quickstart.\n\nEvery Vercel project has a stable production URL. The deployment card shows progress and, when it finishes, links to the deployed site. Without GitHub, v0 deploys the chat's current code to the connected Vercel project. https://v0.app/docs/faqs.\n\nLater changes ship with Publish and then Publish Changes, on the same URL. With GitHub connected, Publish creates or reuses the pull request, merges it into the base branch and waits for the production deploy. If the repo requires checks or reviews, the merge waits until they are met. For this first prototype, the path is the chat without GitHub.",
          whatYouShouldSee:
            "The deployment card in its final state, with a link to the deployed site on the vercel.app domain you confirmed.",
          warning:
            "With GitHub connected, Publish merges into the base branch. This prototype's path is to publish the chat directly, without that repository.",
          proTip:
            "A custom domain is added in the Domains step of the first publish, or at Project menu ... → Settings → Domains. https://v0.app/docs/deployments. If the build fails, the card offers Fix with v0 or Fix Build.",
          imageDescription:
            "Finished deployment card, with the link to the site on a vercel.app domain and Publish in the header.",
        },
      ],
      realUseCases: [
        {
          title: "An internal dashboard with sample data",
          body: "The Start with UI example: sidebar, task list and form. The tasks are samples. Login and a database wait for the Add data layer prompt.",
        },
        {
          title: "A landing from a quickstart prompt",
          body: "Another documented starter: a product landing with a hero and a pricing section for that product. The amounts in that section are the content you ask for in the prompt. https://v0.app/docs/quickstart.",
        },
        {
          title: "The same screen from a screenshot",
          body: "Upload the mockup with the attachment icon or drag it into the chat, and add a sentence for behavior the image does not show. v0 starts from shadcn/ui. https://v0.app/docs/screenshots.",
        },
      ],
      commonMistakes: [
        {
          title: "Asking for login and a database in the first prompt",
          body: "The full-stack guide splits Start with UI and Add data layer. The second prompt is the one for tables and, if you need it, authentication. https://v0.app/docs/full-stack-apps.",
        },
        {
          title: "Sharing the sandbox preview",
          body: "The Preview tab is the app in that chat's sandbox. The production URL belongs to the Vercel project, and it shows on the deployment card after Publish. https://v0.app/docs/sandbox.",
        },
        {
          title: "Opening Design Mode on an old version or on mobile",
          body: "Design Mode is on the latest preview runtime and the latest chat version. It is not available on a read-only chat or a mobile viewport. https://v0.app/docs/design-mode.",
        },
        {
          title: "Publishing with GitHub connected without checking the base branch",
          body: "With GitHub, Publish merges the pull request into the base branch. Required checks and reviews are completed on GitHub. Without GitHub, Publish deploys the chat to the Vercel project. https://v0.app/docs/deployments.",
        },
      ],
      conclusion:
        "The first v0 prototype writes the screen down, opens a chat on v0.app, pastes the UI prompt with sample tasks, asks for one change, confirms a tweak with Apply, reads Code and the diff, and publishes to the Vercel production URL. The sandbox preview and that URL are two moments. If the question is the repo or the chat, continue at cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo). If the question is v0 or Lovable, continue at v0-vs-lovable-ui (/compare/v0-vs-lovable-ui).",
      nextSteps: [
        "To choose v0 or Cursor by whether there is no repository yet, open cursor-vs-v0-prototipo (/compare/cursor-vs-v0-prototipo). For v0 or Lovable on the UI layer, open v0-vs-lovable-ui (/compare/v0-vs-lovable-ui).",
        "Login and data go in a separate prompt. The guide calls it Add data layer: https://v0.app/docs/full-stack-apps. Integrations (Supabase, Neon, Upstash, Blob) are at Project menu ... → Settings → Integrations.",
        "The repository is created at Project menu ... → Settings → GitHub. From that repo, the catalog flow is cursor-repo-existente (/tutorials/cursor-repo-existente) and the scope-and-diff method is cursor-como-ide-con-ia (/tutorials/cursor-como-ide-con-ia).",
        "The first Lovable app, if the job is an app published from chat, is lovable-primera-app (/tutorials/lovable-primera-app).",
        "Tool page: /tools/v0/.",
      ],
      takeaway:
        "Screen note → new chat on v0.app → UI prompt with sample tasks → one change → Design Mode and Apply → Code and Diff → Publish → Publish Changes when the preview no longer matches the production URL.",
    },
  },
};
