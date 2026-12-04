import { tutorialHero } from "@/content/media";
import type { Tutorial } from "@/types/content";

const slug = "grok-bot-primer-teammate";

export const grokBotPrimerTeammate: Tutorial = {
  id: slug,
  slug,
  category: "productivity",
  level: "advanced",
  estimatedTime: 18,
  publishedAt: "2026-12-04",
  lastUpdated: "2026-12-04",
  toolsUsed: ["grok-bot", "cursor"],
  relatedTutorials: [
    "grok-bot-segundo-teammate",
    "grok-bot-primera-rutina",
    "cursor-como-ide-con-ia",
  ],
  tags: ["grok-bot", "teammate", "cursor", "xai"],
  hero: tutorialHero(slug, {
    es: {
      alt: "App de Grok Bot con el primer teammate y el ordenador en la nube",
      caption: "Un oficio. Un handoff. Tú revisas antes de que actúe.",
      hint: "Hero: app de escritorio de Grok Bot, chat del primer Bot y la ventana del ordenador en la nube de Cursor.",
    },
    en: {
      alt: "Grok Bot app with the first teammate and the cloud computer",
      caption: "One job. One handoff. You review before it acts.",
      hint: "Hero: Grok Bot desktop app, first Bot chat and the Cursor cloud computer window.",
    },
  }),
  copy: {
    es: {
      title: "Grok Bot: primer teammate (2026)",
      metaTitle: "Grok Bot: primer teammate en el ordenador en la nube (2026)",
      metaDescription:
        "Instala la app, entra con tu cuenta de Cursor, dale un oficio y un handoff con punto de parada. La VM es de Cursor, no el chat de Grok.",
      excerpt:
        "Un Bot, un oficio y un primer encargo en el ordenador en la nube de tu cuenta de Cursor. Tú firmas accesos y aprobaciones.",
      intro:
        "Grok Bot es un teammate de xAI que trabaja en un ordenador en la nube de Cursor: navegador, archivos y terminal de esa VM, compartida por los Bots de tu cuenta. No es el chat de Grok. La guía oficial de arranque está en https://docs.x.ai/grok-bot/get-started y el enlace de acceso, cuando hace falta, en https://cursor.com/bot/onboarding. Este flujo deja un Bot con un solo oficio, un handoff de cinco piezas y un punto de revisión. El segundo oficio va en grok-bot-segundo-teammate.",
      problem:
        "Preguntar en un chat no cierra el trabajo en el correo, un documento o un panel. Sin oficio ni punto de parada, el Bot improvisa en la VM de tu cuenta. Los archivos, las sesiones del navegador y los logins de ese ordenador los comparten todos tus Bots: no sirven como frontera de seguridad.",
      whatYouWillLearn: [
        "Instalar la app de escritorio y entrar con la cuenta de Cursor que tiene acceso",
        "Dar un solo oficio al primer Bot y pedirle que lo recuerde",
        "Escribir un handoff de cinco piezas con un encargo que no pide login",
        "Dejar los secretos fuera del chat y tomar el ordenador solo cuando el formulario no basta",
        "Leer la approval card antes de permitir una acción",
        "Pedir que recuerde el formato y dejar la routine para cuando el resultado ya esté bien",
        "Saber cuándo el siguiente paso es otro Bot y cuándo es Cursor",
      ],
      prerequisites: [
        "Acceso a Grok Bot en tu cuenta de Cursor. En The X Subscription entra con Premium, Super o Ultra (Plus y Free no lo incluyen). En un plan legacy de Cursor, con cualquier plan individual de pago o con Teams self-serve. También puedes enlazar SuperGrok, SuperGrok Plus, SuperGrok Heavy o X Premium+, o usar Sign in with Grok con un asiento de Grok Business. En Enterprise lo activa un admin. No hay una suscripción aparte de Grok Bot.",
        "App de escritorio en macOS, Windows o Linux. iPhone y Android llegan a los mismos Bots; este flujo empieza en el escritorio.",
        "Un encargo real que puedas pegar (notas, un doc) y revisar sin enviar nada.",
        "La cuenta no puede quedarse en Privacy Mode (Legacy): Grok Bot necesita almacenamiento en la nube.",
      ],
      steps: [
        {
          title: "Instala la app y entra con tu cuenta de Cursor",
          content:
            "Descarga Grok Bot desde https://x.ai/bot y ábrelo. En un equipo, la página de Grok Bot del dashboard tiene la fila Download Grok Bot. En la bienvenida elige Sign in y termina en el navegador. Grok Bot usa tu cuenta de Cursor: no hay un login distinto. Si la empresa usa SSO, entra como siempre. Si el acceso viene de SuperGrok o de X Premium+, en el escritorio abre https://cursor.com/bot/onboarding (Get Started with Grok Bot) y elige Link Grok Account. Si ya tienes acceso, Link Grok Account puede no salir: mira Settings → Usage & billing → Manage plan, donde Get access with Grok solo aparece si enlazar subiría el uso. Si el acceso es un asiento de Grok Business, elige Sign in with Grok con la cuenta que tiene el asiento. Si la app pide salir de Privacy Mode (Legacy), pasa a Privacy Mode; en un equipo lo cambia un admin. En iPhone o Android, Link Grok Account está en la pantalla de acceso y después se confirma con Finished Linking? Refresh My Status.",
          whatYouShouldSee:
            "La app de escritorio con tu cuenta de Cursor y, tras una intro breve, un chat con el primer Bot. Si aún no hay acceso, la pantalla de acceso de Grok Bot (no el chat de Grok).",
          warning:
            "Un enlace de SuperGrok o X Premium+ a una cuenta de Cursor es permanente: no puedes moverlo tú. Comprueba la cuenta antes de pulsar Link Grok Account. Algunas cuentas ven Start trial en la pantalla de acceso; es un crédito de uso y no se convierte solo en un plan de pago.",
          imageDescription:
            "App de Grok Bot en la bienvenida con Sign in, o la página Get Started with Grok Bot en cursor.com/bot/onboarding.",
        },
        {
          title: "Dale un solo oficio al primer Bot",
          content:
            "La app prepara ese primer Bot con el nombre Grok Bot y abre el chat. En el primer mensaje escribe un oficio de una frase y pídele que recuerde cómo quieres el trabajo. Un Bot con un oficio guarda contexto más útil que un ayudante que lo hace todo. Ejemplo de oficio: «Resumes notas internas. No envías, no publicas y no cambias producción.» Para renombrarlo, clic en el nombre arriba del chat y otra vez para editarlo. Un Bot adicional se crea con New Bot (el + arriba de la barra lateral) o con Cmd/Ctrl+N: nombre y Create. En un equipo, + abre un menú con Create a Bot o Browse Team Bots. Este flujo se queda en el primero.",
          whatYouShouldSee:
            "Un chat con el Bot y tu mensaje de oficio, más una confirmación de que recordará ese trabajo y esos límites.",
          tip:
            "Si el oficio mezcla correo, código y redacción larga, páralo aquí. Un segundo trabajo distinto es grok-bot-segundo-teammate, no un párrafo más en este Bot.",
          imageDescription:
            "Chat del primer Bot con un oficio de una frase y la regla de no enviar ni tocar producción.",
        },
        {
          title: "Escribe el primer handoff en cinco piezas",
          content:
            "Pide el encargo como se lo pedirías a un compañero. En este sitio el mensaje lleva cinco piezas, todas en el mismo texto (no son campos de la app): contexto, entregable, formato, límites y punto de parada. Encajan con lo que la guía oficial pide decir: qué quieres de vuelta, qué fuentes usar, qué límites hay y cuándo tiene que consultarte. Empieza con algo que no pida login. Ejemplo: «Contexto: estas notas que pego debajo. Entregable: un recap de la reunión. Formato: decisiones, fechas que estén escritas en las notas y preguntas abiertas. No inventes citas. Límites: no envíes mensajes, no publiques y no cambies producción. Punto de parada: muéstrame el recap y espera mi OK.» Cuando una acción necesite tu OK, el Bot muestra una approval card y espera.",
          whatYouShouldSee:
            "Tu mensaje con las cinco piezas visible en el chat, y un recap que no añade citas que no estaban en las notas. Si propone una acción, una approval card en espera.",
          tip:
            "Si no puedes nombrar el entregable en una línea, el encargo sigue siendo una pregunta de chat. Acórtalo hasta que el formato quepa en la pieza «formato».",
          imageDescription:
            "Mensaje de handoff en el chat del Bot con contexto, entregable, formato, límites y punto de parada, y notas pegadas debajo.",
        },
        {
          title: "Si hace falta acceso, no pegues el secreto en el chat",
          content:
            "El encargo de las notas no necesita login. Cuando otro sí lo necesite, el Bot usa primero un login guardado en Vault, luego un gestor de contraseñas conectado (por ejemplo 1Password) y, si no, te pide un Secure Form. En ese camino no ve la contraseña, y la sesión suele quedar iniciada en el ordenador del Bot para la próxima vez. No envíes una contraseña, un código de un solo uso ni una API key en el chat normal. Si el paso es SSO, una passkey, un CAPTCHA que el formulario no puede cerrar u otra confirmación humana, el Bot te pasa el ordenador: elige Take over en la petición, o Open computer y luego Take control, termina solo ese paso, elige I'm done y dile que siga. En otras guías de este sitio ese ordenador en la nube es Agent Computer. La sesión queda en la VM de tu cuenta y la comparten tus Bots.",
          whatYouShouldSee:
            "O bien el recap del paso anterior sin ninguna ventana de login, o bien tú en el ordenador del Bot completando un solo paso, sin secretos escritos en el hilo.",
          warning:
            "Cierra la sesión de un servicio que no quieras dejar disponible para el resto de Bots. Borrar un Bot no borra los archivos ni las sesiones de ese ordenador compartido.",
          imageDescription:
            "Petición Take over o ventana Open computer con Take control, y el chat del Bot sin contraseñas.",
        },
        {
          title: "Lee la approval card antes de permitir nada",
          content:
            "Auto Review revisa la acción que el Bot está a punto de hacer (un comando, una app conectada o el uso del ordenador). Muchas siguen solas. Si hace falta tu OK, la approval card muestra la operación propuesta y sus datos, y espera. Una acción que coincida con una regla Ask first siempre enseña tarjeta. Revisa destino, alcance y valores. Allow once hace esa acción ahora y no guarda una regla. Always allow la hace y guarda una regla Allow en Custom Rules. Deny no la hace. No apruebes una acción cuyo efecto no sepas nombrar: pide que la explique o que deje un borrador. Una aprobación no deshace trabajo ya hecho. En un chat que tú empezaste, la tarjeta espera tu respuesta. En las guías de este sitio ese corte es el punto de parada del handoff («espera mi OK»).",
          whatYouShouldSee:
            "El recap (o el borrador) en el chat y, si hubo una acción sensible, una approval card con la operación a la vista. Ningún envío ni cambio de producción que no hayas permitido.",
          warning:
            "Si una tarjeta pide ejecutar comandos en tu ordenador local, este primer encargo no lo necesita: el trabajo va en la VM de Cursor. Elige Deny once. Always allow en esa pregunta cambia el ajuste para todos tus Bots.",
          imageDescription:
            "Approval card en el chat con la acción propuesta y los botones Allow once y Deny, junto al recap.",
        },
        {
          title: "Pide que recuerde el formato; la routine, solo si ya cuadra",
          content:
            "Di qué preferencia quieres conservar, por ejemplo el formato del recap y la regla de no enviar. Pídele que lo recuerde. Una skill describe cómo hacer una tarea; una routine asigna ese flujo a un Bot y dice cuándo corre (un horario o, donde exista, un evento). Prueba la skill en un encargo real de una vez antes de convertirla en routine. Si el recap de este handoff ya está bien, puedes pedirle que lo haga en un horario y entonces pasa a ser una routine. Si todavía no cuadra, no programes: el flujo de horario está en grok-bot-primera-rutina. El trabajo en la VM sigue aunque cierres el portátil; en este primer encargo quédate hasta leer el resultado.",
          whatYouShouldSee:
            "El Bot confirma en el chat el formato y los límites que recordará. Sin un horario nuevo, salvo que se lo hayas pedido después de un recap correcto.",
          proTip:
            "Pregúntale «¿qué recuerdas de este oficio?» y comprueba que responde el trabajo y los límites, no una lista de roles.",
          imageDescription:
            "Respuesta del Bot que repite el formato del recap y la regla de no enviar, sin un horario en pantalla.",
        },
        {
          title: "Un oficio aquí; el segundo teammate va aparte",
          content:
            "Quédate en este Bot si el siguiente encargo es el mismo entregable. Crea otro solo cuando cambie el trabajo: otro formato, otra herramienta u otro riesgo. Todos los Bots de tu cuenta usan un único ordenador en la nube, con los mismos archivos y las mismas sesiones, así que un segundo perfil no aísla datos. Ese paso está en grok-bot-segundo-teammate. Si lo que toca es código en tu repo, abre Cursor: el IDE no es este teammate, y el flujo de partida está en cursor-como-ide-con-ia. El chat de Grok sigue siendo otra app; no le pidas ahí una VM ni una approval card.",
          whatYouShouldSee:
            "Un solo Bot con el oficio de las notas, el handoff releído y ninguna routine de otro trabajo. La decisión de parar o de seguir escrita en una línea.",
          tip:
            "Para un segundo Bot, el atajo de la app es New Bot o Cmd/Ctrl+N. No lo pulses hasta tener este oficio estable.",
          imageDescription:
            "Lista lateral con un Bot y el chat del recap. Sin un segundo perfil creado.",
        },
      ],
      realUseCases: [
        {
          title: "Recap desde notas pegadas",
          body: "Pegas las notas, pides decisiones y fechas que ya estén escritas, y prohibes inventar citas. No hace falta login. Es el handoff de este flujo.",
        },
        {
          title: "Bandeja, sin enviar",
          body: "La guía oficial propone ordenar el correo no leído y dejar borradores de respuesta. El límite explícito es no enviar nada. El acceso, si hace falta, lo tomas tú en el ordenador del Bot.",
        },
        {
          title: "Brief de la mañana, sin publicar",
          body: "Otro encargo documentado: resumir qué cambió en inbox, calendario, Slack y docs, y dejar el texto como borrador. El punto de parada es no publicarlo.",
        },
      ],
      commonMistakes: [
        {
          title: "Abrir el chat de Grok",
          body: "El chat de Grok y Grok Bot son apps distintas. El teammate con ordenador en la nube se abre en la app de Grok Bot e inicia sesión con la cuenta de Cursor. El onboarding, si hay que enlazar un plan, está en cursor.com/bot/onboarding.",
        },
        {
          title: "Un Bot que hace de todo",
          body: "La documentación pide un oficio en el primer mensaje. Un ayudante genérico acumula peor contexto. El segundo oficio es otro Bot.",
        },
        {
          title: "Contraseñas en el chat",
          body: "Vault, el gestor conectado o un Secure Form rellenan el acceso sin enseñar la contraseña al Bot. Un código de un solo uso o una API key tampoco van en el chat normal.",
        },
        {
          title: "Aprobar una tarjeta que no entiendes",
          body: "Allow once ejecuta esa acción. Always allow además guarda una regla. Si no sabes el efecto, Deny y pide un borrador.",
        },
        {
          title: "Creer que otro Bot aísla la sesión",
          body: "El ordenador se asigna a tu usuario, no a cada Bot. Archivos y logins se comparten. Cierra la sesión que no quieras heredar.",
        },
      ],
      conclusion:
        "El primer teammate en Grok Bot es un Bot con un oficio, un handoff que dice qué quieres, de dónde, con qué límites y cuándo parar, y tu lectura de la approval card. El ordenador es la VM en la nube de tu cuenta de Cursor. El chat de Grok no hace ese trabajo. Cuando el formato aguante, la routine está en grok-bot-primera-rutina. Cuando el oficio cambie, el siguiente perfil está en grok-bot-segundo-teammate.",
      nextSteps: [
        "Si el mismo recap se repite y el resultado ya cuadra, programa el horario en grok-bot-primera-rutina.",
        "Si el siguiente trabajo es otro oficio, crea el segundo Bot con grok-bot-segundo-teammate. La VM sigue siendo una.",
        "Si el trabajo es código en tu repo, sigue en cursor-como-ide-con-ia.",
      ],
      takeaway:
        "Cuenta de Cursor → un oficio → handoff de cinco piezas → secretos fuera del chat → leer la approval card → recordar el formato. La routine y el segundo Bot vienen después.",
    },
    en: {
      title: "Grok Bot: first teammate (2026)",
      metaTitle: "Grok Bot: first teammate on the cloud computer (2026)",
      metaDescription:
        "Install the app, sign in with your Cursor account, give it one job and a handoff with a stop point. The VM is Cursor's, not Grok chat.",
      excerpt:
        "One Bot, one job and a first task on the cloud computer tied to your Cursor account. You own sign-in and approvals.",
      intro:
        "Grok Bot is an xAI teammate that works on a Cursor cloud computer: that VM's browser, files and terminal, shared by every Bot on your account. It is not the Grok chat app. The official setup guide is at https://docs.x.ai/grok-bot/get-started and the access link, when you need it, is at https://cursor.com/bot/onboarding. This flow leaves one Bot with a single job, a five-part handoff and a review point. A second job belongs in grok-bot-segundo-teammate.",
      problem:
        "Asking a chat does not finish the work in mail, a document or a dashboard. Without a job and a stop point, the Bot improvises on your account VM. Files, browser sessions and logins on that computer are shared by all of your Bots. Separate Bots are not a security boundary.",
      whatYouWillLearn: [
        "Install the desktop app and sign in with the Cursor account that has access",
        "Give the first Bot one job and ask it to remember it",
        "Write a five-part handoff for a task that needs no login",
        "Keep secrets out of chat and take the computer only when a form cannot finish the step",
        "Read the approval card before you allow an action",
        "Ask it to remember the format and save a routine only after the result is already right",
        "Know when the next step is another Bot and when it is Cursor",
      ],
      prerequisites: [
        "Grok Bot access on your Cursor account. On The X Subscription that is Premium, Super or Ultra (Plus and Free do not include it). On a legacy Cursor plan, any paid individual plan or self-serve Teams. You can also link SuperGrok, SuperGrok Plus, SuperGrok Heavy or X Premium+, or use Sign in with Grok with a Grok Business seat. On Enterprise an admin turns it on. There is no separate Grok Bot subscription.",
        "The desktop app on macOS, Windows or Linux. iPhone and Android reach the same Bots; this flow starts on desktop.",
        "A real task you can paste (notes, a doc) and review without sending anything.",
        "The account cannot stay on Privacy Mode (Legacy): Grok Bot needs cloud data storage.",
      ],
      steps: [
        {
          title: "Install the app and sign in with your Cursor account",
          content:
            "Download Grok Bot from https://x.ai/bot and open it. On a team, the Grok Bot page of the dashboard has a Download Grok Bot row. On the welcome screen choose Sign in and finish in the browser. Grok Bot uses your Cursor account: there is no separate login. If the company uses SSO, sign in the usual way. If access comes from SuperGrok or X Premium+, on desktop open https://cursor.com/bot/onboarding (Get Started with Grok Bot) and choose Link Grok Account. If you already have access, Link Grok Account may be absent: check Settings → Usage & billing → Manage plan, where Get access with Grok appears only when linking would raise your usage. If access is a Grok Business seat, choose Sign in with Grok on the account that holds the seat. If the app asks you to leave Privacy Mode (Legacy), switch to Privacy Mode; on a team an admin changes that setting. On iPhone or Android, Link Grok Account is on the access screen and you confirm with Finished Linking? Refresh My Status.",
          whatYouShouldSee:
            "The desktop app signed in with your Cursor account and, after a short intro, a chat with the first Bot. If you do not have access yet, the Grok Bot access screen (not the Grok chat app).",
          warning:
            "A SuperGrok or X Premium+ link to a Cursor account is permanent: you cannot move it yourself. Check the account before you choose Link Grok Account. Some accounts see Start trial on the access screen; it is a usage credit and does not turn into a paid plan on its own.",
          imageDescription:
            "Grok Bot app on the welcome screen with Sign in, or the Get Started with Grok Bot page at cursor.com/bot/onboarding.",
        },
        {
          title: "Give the first Bot a single job",
          content:
            "The app sets up that first Bot, named Grok Bot, and opens a chat. In the first message write a one-sentence job and ask it to remember how you want the work done. A Bot with one job builds more useful context than a catch-all helper. Example job: «You summarize internal notes. You do not send, publish or change production.» To rename it, click the name at the top of the chat, then click the name again to edit it. An extra Bot is New Bot (the + at the top of the sidebar) or Cmd/Ctrl+N: name it and choose Create. On a team, + opens a menu with Create a Bot or Browse Team Bots. This flow stays on the first Bot.",
          whatYouShouldSee:
            "A chat with the Bot and your job message, plus a confirmation that it will remember that work and those limits.",
          tip:
            "If the job mixes mail, code and long-form writing, stop here. A different second job is grok-bot-segundo-teammate, not another paragraph on this Bot.",
          imageDescription:
            "First Bot chat with a one-sentence job and a do-not-send, do-not-touch-production rule.",
        },
        {
          title: "Write the first handoff in five parts",
          content:
            "Ask the way you would ask a coworker. On this site the message has five parts, all in the same text (they are not app fields): context, deliverable, format, limits and stop point. They match what the official guide tells you to say: what you want back, which sources to use, any limits and when it should check with you. Start with a task that needs no login. Example: «Context: the notes I paste below. Deliverable: a meeting recap. Format: decisions, dates that are written in the notes and open questions. Do not invent quotes. Limits: do not send messages, do not publish and do not change production. Stop point: show me the recap and wait for my OK.» When an action needs your OK, the Bot shows an approval card and waits.",
          whatYouShouldSee:
            "Your message with the five parts visible in the chat, and a recap that does not add quotes that were not in the notes. If it proposes an action, an approval card waiting.",
          tip:
            "If you cannot name the deliverable in one line, the task is still a chat question. Shrink it until the format fits in the «format» part.",
          imageDescription:
            "Handoff message in the Bot chat with context, deliverable, format, limits and stop point, and pasted notes below.",
        },
        {
          title: "If access is required, do not paste the secret in chat",
          content:
            "The notes task needs no login. When a later task does, the Bot uses a login saved in Vault first, then a connected password manager (such as 1Password), then asks you with a Secure Form. On that path it does not see the password, and the session usually stays signed in on the Bot's computer for next time. Do not send a password, a one-time code or an API key in ordinary chat. If the step is SSO, a passkey, a CAPTCHA the form cannot finish or another human confirmation, the Bot hands you the computer: choose Take over on the request, or Open computer and then Take control, finish only that step, choose I'm done and tell it to continue. Other guides on this site call that cloud computer Agent Computer. The session stays on your account VM and your Bots share it.",
          whatYouShouldSee:
            "Either the recap from the previous step with no login window, or you on the Bot's computer finishing a single step, with no secrets typed in the thread.",
          warning:
            "Sign out of a service you do not want left available to your other Bots. Deleting a Bot does not delete files or sessions on that shared computer.",
          imageDescription:
            "A Take over request or an Open computer window with Take control, and the Bot chat with no passwords.",
        },
        {
          title: "Read the approval card before you allow anything",
          content:
            "Auto Review checks the action the Bot is about to take (a command, a connected app or use of its computer). Many actions run on their own. When it needs your OK, the approval card shows the proposed operation and its inputs, and waits. An action that matches an Ask first rule always shows a card. Review the target, scope and values. Allow once does that action now and saves no rule. Always allow does it and saves an Allow rule to Custom Rules. Deny does not do it. Do not approve an action whose effect you cannot name: ask the Bot to explain it or leave a draft. An approval does not undo work already completed. In a chat you started, the card waits for your answer. In the guides on this site that cut is the handoff stop point («wait for my OK»).",
          whatYouShouldSee:
            "The recap (or the draft) in the chat and, if there was a sensitive action, an approval card with the operation in view. No send and no production change you did not allow.",
          warning:
            "If a card asks to run commands on your local computer, this first task does not need that: the work runs on the Cursor VM. Choose Deny once. Always allow on that question changes the setting for all of your Bots.",
          imageDescription:
            "Approval card in the chat with the proposed action and Allow once and Deny, next to the recap.",
        },
        {
          title: "Ask it to remember the format; routine only if it already fits",
          content:
            "Say which preference to keep, for example the recap format and the do-not-send rule. Ask it to remember that. A skill describes how to perform a task. A routine assigns that workflow to one Bot and says when it runs (a schedule or, where supported, an event). Test the skill on a real one-time task before you turn it into a routine. If this handoff's recap is already right, you can ask it to do the task on a schedule and it becomes a routine. If it is not right yet, do not schedule: the schedule flow is grok-bot-primera-rutina. Work on the VM continues if you close the laptop; for this first task stay until you have read the result.",
          whatYouShouldSee:
            "The Bot confirms in chat the format and limits it will remember. No new schedule unless you asked for one after a correct recap.",
          proTip:
            "Ask «what do you remember about this job?» and check that it answers with the work and the limits, not a list of roles.",
          imageDescription:
            "Bot reply that repeats the recap format and the do-not-send rule, with no schedule on screen.",
        },
        {
          title: "One job here; the second teammate is separate",
          content:
            "Stay on this Bot if the next task is the same deliverable. Create another only when the job changes: another format, another tool or another risk. Every Bot on your account uses one cloud computer, with the same files and the same sessions, so a second profile does not isolate data. That step is grok-bot-segundo-teammate. If the work is code in your repo, open Cursor: the IDE is not this teammate, and the starting flow is cursor-como-ide-con-ia. The Grok chat app is still a different app; do not ask it for a VM or an approval card.",
          whatYouShouldSee:
            "One Bot with the notes job, the handoff reread and no routine for a different job. A one-line decision to stop or continue.",
          tip:
            "For a second Bot, the app shortcut is New Bot or Cmd/Ctrl+N. Do not press it until this job is stable.",
          imageDescription:
            "Sidebar with one Bot and the recap chat. No second profile created.",
        },
      ],
      realUseCases: [
        {
          title: "Recap from pasted notes",
          body: "You paste the notes, ask for decisions and dates that are already written, and forbid invented quotes. No login. This is the handoff in this flow.",
        },
        {
          title: "Inbox, with nothing sent",
          body: "The official guide suggests sorting unread email and leaving reply drafts. The explicit limit is not to send anything. If access is required, you take it on the Bot's computer.",
        },
        {
          title: "Morning brief, unpublished",
          body: "Another documented task: summarize what changed in inbox, calendar, Slack and docs, and leave the text as a draft. The stop point is not to publish it.",
        },
      ],
      commonMistakes: [
        {
          title: "Opening the Grok chat app",
          body: "The Grok chat app and Grok Bot are different apps. The teammate with a cloud computer opens in the Grok Bot app and signs in with your Cursor account. Onboarding, if you need to link a plan, is at cursor.com/bot/onboarding.",
        },
        {
          title: "A Bot that does everything",
          body: "The docs ask for one job in the first message. A generic helper builds worse context. A second job is another Bot.",
        },
        {
          title: "Passwords in chat",
          body: "Vault, a connected password manager or a Secure Form fills the sign-in without showing the password to the Bot. A one-time code or an API key does not belong in ordinary chat either.",
        },
        {
          title: "Approving a card you do not understand",
          body: "Allow once runs that action. Always allow also saves a rule. If you do not know the effect, Deny and ask for a draft.",
        },
        {
          title: "Thinking another Bot isolates the session",
          body: "The computer is assigned to your user, not to each Bot. Files and logins are shared. Sign out of anything you do not want inherited.",
        },
      ],
      conclusion:
        "A first Grok Bot teammate is one Bot with one job, a handoff that says what you want, from where, with which limits and when to stop, and your reading of the approval card. The computer is the cloud VM on your Cursor account. The Grok chat app does not do that work. When the format holds, the routine is in grok-bot-primera-rutina. When the job changes, the next profile is in grok-bot-segundo-teammate.",
      nextSteps: [
        "If the same recap repeats and the result already fits, set the schedule in grok-bot-primera-rutina.",
        "If the next job is a different one, create the second Bot with grok-bot-segundo-teammate. The VM stays one machine.",
        "If the work is code in your repo, continue with cursor-como-ide-con-ia.",
      ],
      takeaway:
        "Cursor account → one job → five-part handoff → secrets out of chat → read the approval card → remember the format. The routine and the second Bot come after.",
    },
  },
};
