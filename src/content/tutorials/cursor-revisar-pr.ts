import { tutorialHero } from "@/content/media";
import type { Tutorial } from "@/types/content";

const slug = "cursor-revisar-pr";

export const cursorRevisarPr: Tutorial = {
  id: slug,
  slug,
  category: "code",
  level: "intermediate",
  estimatedTime: 20,
  publishedAt: "2026-12-09",
  lastUpdated: "2026-12-09",
  toolsUsed: ["cursor"],
  relatedTutorials: [
    "cursor-cloud-agent-primer-pr",
    "cursor-depurar-errores",
    "cursor-reglas-proyecto",
  ],
  tags: [
    "cursor",
    "bugbot",
    "pull-request",
    "revision",
    "github",
    "agente",
    "2026",
  ],
  hero: tutorialHero(slug, {
    es: {
      alt: "Pull request de GitHub con comentarios de Bugbot y el check Cursor Bugbot",
      caption: "Bugbot comenta el diff. Tú decides si el PR se mergea.",
      hint: "Hero 1600×900: PR en GitHub con comentarios en línea de Bugbot, resumen en la descripción y el check Cursor Bugbot visible.",
    },
    en: {
      alt: "GitHub pull request with Bugbot comments and the Cursor Bugbot check",
      caption: "Bugbot comments on the diff. You decide whether the PR merges.",
      hint: "Hero 1600×900: GitHub PR with Bugbot inline comments, a summary in the description and the Cursor Bugbot check visible.",
    },
  }),
  copy: {
    es: {
      title: "Cursor: revisar un PR con el agente (2026)",
      metaTitle: "Revisar un pull request con Bugbot en Cursor",
      metaDescription:
        "Activa Bugbot, lee el diff, lanza la revisión con cursor review o /review-bugbot y usa el check Cursor Bugbot antes de mergear.",
      excerpt:
        "Bugbot revisa el diff del pull request y deja comentarios. Tú lees el alcance, el check y cada hallazgo antes de mergear.",
      intro:
        "Bugbot es el agente de Cursor que revisa pull requests: analiza el diff y publica comentarios con una explicación y una sugerencia de arreglo. Por defecto corre en cada actualización del PR, y también cuando lo pides. También puedes lanzarlo desde el agente, antes de subir el código, con /review-bugbot o /review. La documentación está en https://cursor.com/docs/bugbot. Este flujo asume un PR en GitHub (la app sigue listada allí como Cursor). Si el PR lo va a abrir un Cloud Agent, el camino de ida está en cursor-cloud-agent-primer-pr. Si un comentario señala un fallo que puedes reproducir, el arreglo sigue cursor-depurar-errores.",
      problem:
        "Un PR «terminado» sigue siendo un diff. Si mergeas porque apareció un comentario del agente, o porque el check pasó a success, te saltas la lectura del alcance. Si el comentario de disparo sale de una cuenta bot o de una GitHub App, Bugbot lo ignora y parece que la revisión no existe. Si el PR supera el límite de tamaño, Bugbot deja un comentario pidiendo partir el cambio y esa pasada no cuenta como revisión. Y las reglas de .cursor/rules no llegan a Bugbot salvo que .cursor/BUGBOT.md las enlace.",
      whatYouWillLearn: [
        "Dejar por escrito el criterio de revisión de un PR concreto",
        "Conectar GitHub y encender Bugbot en el repositorio",
        "Leer Files changed antes de pedir la revisión",
        "Lanzar Bugbot con un comentario en el PR o con /review-bugbot en el agente",
        "Leer comentarios, resumen y el check Cursor Bugbot",
        "Cerrar cada hallazgo y dejar reglas en .cursor/BUGBOT.md",
      ],
      prerequisites: [
        "Cuenta de Cursor y un pull request en un repo al que puedas comentar (GitHub en este recorrido)",
        "Integración de GitHub conectada, o permiso para conectarla desde Integrations en el dashboard (https://cursor.com/docs/integrations/github)",
        "En un plan individual, un PR del que tú eres autor: ahí es donde corre Bugbot. En equipo, un repo privado con Bugbot encendido",
        "Saber leer un diff en Files changed. Si el PR aún no existe, ábrelo antes con cursor-cloud-agent-primer-pr",
        "20 minutos de lectura y decisión, más el tiempo que tarde la revisión",
      ],
      steps: [
        {
          title: "Elige el PR y anota el criterio",
          content:
            "Abre el pull request que vas a revisar: uno tuyo, o el que dejó Cloud Agent si seguiste cursor-cloud-agent-primer-pr. Copia la URL completa (github.com/org/repo/pull/N).\n\nEn tres líneas, escribe el criterio de esta revisión:\n\n1. Pregunta: qué tenía que quedar resuelto (el issue, el brief o el test).\n2. Alcance: carpetas que el diff puede tocar, y carpetas que quedan fuera.\n3. Hecho: qué vas a comprobar tú además de los comentarios (el diff, y el CI del repo si ya existe).\n\nBugbot analiza el diff y señala bugs, problemas de seguridad y problemas de calidad. El criterio de arriba es tuyo: es la lista con la que vas a leer lo que publique.",
          whatYouShouldSee:
            "La URL del PR y una nota de tres líneas: pregunta, alcance y hecho.",
          tip: "Un PR de Cloud Agent se revisa en GitHub igual que cualquier otro. El enlace tiene que abrir github.com/.../pull/N.",
          imageDescription:
            "PR de GitHub abierto junto a una nota con pregunta, alcance y hecho.",
        },
        {
          title: "Conecta GitHub y enciende Bugbot",
          content:
            "En el dashboard, entra en Integrations y pulsa Connect junto a GitHub, o Manage si ya está conectado. Elige All repositories o Selected repositories. En GitHub la aplicación sigue listada como Cursor. La guía de la integración está en https://cursor.com/docs/integrations/github.\n\nDespués abre Bugbot dentro de Automations y confirma que el repositorio de este PR está encendido. En GitHub, conectar enciende Bugbot en los repositorios a los que das acceso. Se quedan apagados cuando quien conecta no es admin del equipo y conecta un equipo enterprise, o un equipo que ya tenía Bugbot encendido. Si en el repo ves Request access, el repositorio sigue apagado hasta que un admin lo encienda.\n\nEn una cuenta individual, Bugbot corre solo en los PR que tú autoras. En un equipo, corre para todos los contribuidores de los repos privados activados, estén o no en el equipo. Cada revisión se factura una vez, a la cuenta que tiene Bugbot encendido en ese repositorio. Las tarifas están en la página de precios que enlaza https://cursor.com/docs/bugbot.",
          whatYouShouldSee:
            "El repositorio figura encendido en Bugbot, dentro de Automations, y el PR pertenece a ese repo.",
          warning:
            "Si el interruptor no está y solo ves Request access, un comentario cursor review no va a revisar ese repo hasta que un admin lo active.",
          tip: "En repos públicos, el interruptor Public repositories de los ajustes de equipo decide si la revisión automática cubre PRs de personas de fuera y de bots. Si nadie lo ha cambiado, queda encendido en equipos creados antes del 22 de octubre de 2026 y apagado en los creados desde entonces. Un cursor review o bugbot run manual no depende de ese interruptor.",
          imageDescription:
            "Bugbot en Automations con el repositorio de GitHub encendido.",
        },
        {
          title: "Lee el diff antes de pedir la revisión",
          content:
            "En el PR, abre Files changed. Compara la lista de archivos con el alcance de tu nota. Marca lo que se sale: CI, locks, configuración, tests cuyo assert desaparece, carpetas que el brief dejaba quietas.\n\nSi el cambio es enorme, pártelo antes de lanzar Bugbot. Bugbot omite los PR que superan su límite de tamaño (lo mide en líneas cambiadas y en caracteres del diff) y publica un comentario pidiendo que dividas el cambio. Esa pasada omitida no registra uso de revisión. Los archivos marcados linguist-generated en .gitattributes quedan fuera y no cuentan para ese límite.\n\nEsta lectura es la misma que harías al revisar el PR de un Cloud Agent en cursor-cloud-agent-primer-pr. Bugbot se apoya en ella: también lee los comentarios que ya existan, de hilo y en línea, para no repetirlos.",
          whatYouShouldSee:
            "Una lista de archivos que coincide con tu alcance, o una lista corta de archivos que vas a rechazar. En un PR enorme, el plan es partirlo.",
          warning:
            "Un comentario que pide dividir el PR es una revisión que no se hizo. El diff sigue sin estar revisado por Bugbot.",
          imageDescription:
            "Pestaña Files changed con el diff y la nota de alcance al lado.",
        },
        {
          title: "Lanza la revisión en el PR o desde el agente",
          content:
            "En el PR. Si Bugbot aún no ha comentado, escribe un comentario desde tu usuario de GitHub: cursor review o bugbot run. Bugbot ignora esos comandos cuando los publica una cuenta bot o una GitHub App. Sirven en cualquier PR. Hacen falta si activaste Run only when mentioned, y también si la revisión automática no incluye drafts: en equipo y en enterprise, los drafts entran en automático solo con Enable reviews on draft PRs en tus ajustes personales.\n\nEn el agente, antes de abrir o actualizar el PR. En el chat escribe /review-bugbot o /review. Esos comandos lanzan Bugbot desde el agente. La documentación los sitúa en el editor a partir de la versión 3.7, en https://cursor.com/agents y en la CLI cursor-agent. Por defecto, /review-bugbot revisa los cambios de tu rama frente a la rama base por defecto, commits incluidos y cambios aún sin commit. Si quieres menos, pide que revise solo lo que no has commiteado. Si la base no es la rama por defecto, dile contra qué rama comparar.\n\n/review-bugbot guarda el patch ID de ese diff. Cuando Bugbot en GitHub, GitLab o Bitbucket ve el mismo patch ID, se salta la revisión remota y deja un comentario diciendo que ese diff ya estaba revisado. El caso de uso que documentan: corres /review-bugbot y después abres el PR con el mismo diff.",
          whatYouShouldSee:
            "Un comentario tuyo con cursor review o bugbot run, o el agente ejecutando /review-bugbot. Después, comentarios de Bugbot, o un aviso de que ese diff ya estaba revisado.",
          warning:
            "El comentario tiene que salir de tu usuario. El mismo texto publicado por el bot que abrió el PR no arranca la revisión. En Bitbucket Data Center, cursor review y bugbot run no se ejecutan.",
          tip: "Si la pasada no aparece, comenta cursor review verbose=true o bugbot run verbose=true. Bugbot publica el registro, qué reglas cargó y un request ID.",
          imageDescription:
            "Comentario de GitHub con el texto cursor review, o el campo del agente con /review-bugbot.",
        },
        {
          title: "Lee comentarios, resumen y el check",
          content:
            "Cuando la pasada termina, mira tres sitios.\n\nLos comentarios en línea traen la explicación y una sugerencia de arreglo. Bugbot ya tuvo en cuenta los comentarios previos del PR para no duplicarlos.\n\nEl resumen. Por defecto, Post PR Summary está en In Description: Bugbot escribe el resumen en la descripción del PR y lo actualiza en cada revisión. En Bugbot Automations puedes pasarlo a comentario o apagarlo. En tus propios PR, el ajuste PR Summaries puede ser On, Off o Use Installation Default.\n\nEl check de GitHub se llama Cursor Bugbot. success: no hay issues y no quedan comentarios de Bugbot sin resolver de pasadas anteriores. neutral: hay hallazgos (es la conclusión por defecto), un commit más nuevo canceló la pasada, o hubo un error interno. failure: hay hallazgos y el check está configurado para fallar si quedan issues sin resolver. Bugbot no emite la conclusión skipped.\n\nPedir ese check en la protección de la rama asegura que Bugbot llegó a correr. Los hallazgos, en la configuración por defecto, no bloquean el merge, porque la conclusión es neutral. Si en tu organización existe fail-on-unresolved-issues y lo activas, los hallazgos sin resolver pasan a failure.\n\nPor defecto la revisión es incremental: solo el cambio desde la revisión anterior de Bugbot. Para que cada push revise el diff completo, apaga Incremental Review en Bugbot Automations.",
          whatYouShouldSee:
            "Comentarios de Bugbot en el diff, el resumen en la descripción (si sigue el ajuste por defecto) y el check Cursor Bugbot en success o en neutral.",
          warning:
            "neutral con hallazgos es el resultado normal de una revisión que encontró algo. El merge sigue disponible mientras no actives el fallo por issues sin resolver.",
          tip: "Bugbot no lee el contenido de rutas que parecen credenciales: .env, id_rsa, *.pem, credentials.json, *.tfvars y el estado de Terraform. Las plantillas como .env.example sí entran. El código fuente que deja una clave escrita también se revisa.",
          imageDescription:
            "PR con comentarios en línea, resumen en la descripción y el check Cursor Bugbot.",
        },
        {
          title: "Cierra cada hallazgo con un diff que entiendas",
          content:
            "Recorre los comentarios uno a uno. Para cada uno, escribe una frase: bug en el diff, regla que quieres conservar, o comentario que no aplica a este cambio.\n\nFix in Cursor abre el hallazgo en el editor. Fix in Web lo abre en https://cursor.com/agents. El diff que salga de ahí se lee igual que el PR original.\n\nAutofix, si está activado en Bugbot Automations, arranca un Cloud Agent para corregir lo que Bugbot encontró, hace push a una rama nueva o a la rama del PR, y comenta el resultado en el PR original. En la rama existente hay un máximo de 3 intentos por PR. En GitHub puedes elegir rama nueva o commit a la rama existente; tus ajustes personales mandan sobre el valor del equipo en tus propios PR. En un PR apilado, cuya base no es la rama por defecto del repo, Commit to Existing Branch no empuja a tu rama: en GitHub el arreglo queda en una rama nueva. Autofix necesita uso adicional disponible y Storage activado. En Legacy Privacy Mode no corre. Con Autofix en Off, el camino son los enlaces Fix in Cursor y Fix in Web.\n\nSi el hallazgo es un fallo que puedes reproducir, sigue cursor-depurar-errores: log real, hipótesis antes de editar, test y un diff pequeño. Si GitHub muestra también el check Cursor Bugbot Autofix, ese check solo usa success o neutral.",
          whatYouShouldSee:
            "Cada comentario con una decisión escrita, y cualquier arreglo en un diff que puedes explicar. El PR sigue sin mergear.",
          warning:
            "Un parche que vacía un assert o toca archivos fuera de tu alcance se rechaza en el diff, igual que en una revisión humana.",
          proTip:
            "success significa que Bugbot no encontró issues y que no quedan comentarios suyos sin resolver. El criterio de hecho de tu nota se comprueba igual.",
          imageDescription:
            "Comentario de Bugbot con Fix in Cursor y Fix in Web, y una nota de decisión al lado.",
        },
        {
          title: "Deja las reglas de revisión en el repo",
          content:
            "Si el mismo tipo de comentario va a repetirse, escríbelo en .cursor/BUGBOT.md en la raíz del repo. Bugbot siempre incluye ese archivo. Un .cursor/BUGBOT.md dentro de una carpeta entra cuando la revisión toca archivos de esa carpeta. Bugbot no busca un BUGBOT.md fuera de los directorios .cursor/.\n\nLas reglas de proyecto de cursor-reglas-proyecto, los .mdc de .cursor/rules, no aplican a una pasada de Bugbot salvo que un .cursor/BUGBOT.md las enlace con un enlace Markdown. El enlace se resuelve desde la carpeta del archivo que lo contiene. Bugbot ignora URLs, rutas absolutas y archivos que no sean .md o .mdc. Esos archivos enlazados se leen del commit de la cabeza del PR.\n\nCada regla se corta a 30.000 caracteres. El bloque combinado que entra en una revisión tiene un tope de 100.000. Para ver qué entró en una pasada, comenta bugbot run verbose=true o cursor review verbose=true: la tabla marca las reglas truncadas o omitidas.\n\nOpcional: .cursor/config/bugbot.yaml en la raíz se lee de la rama base del PR, la rama de destino. Un PR no cambia con su propia copia cómo lo va a revisar Bugbot. Si el archivo no está, Bugbot sigue con el mismo comportamiento que sin ese archivo.",
          whatYouShouldSee:
            "Un .cursor/BUGBOT.md corto en el repo, o la confirmación de que esta revisión no necesita una regla nueva. La tabla de verbose=true, si la pediste, lista las reglas de esa pasada.",
          tip: "Una regla útil nombra una ruta y una condición comprobable. Una regla que solo dice «sé cuidadoso» no cambia el diff.",
          proTip:
            "En un comentario del PR, @cursor remember seguido del hecho que quieres guardar lo deja como regla aprendida para revisiones futuras. Ese aprendizaje cuenta como uso de Bugbot, igual que una revisión.",
          imageDescription:
            "Archivo .cursor/BUGBOT.md en la raíz del repo, abierto junto al PR.",
        },
        {
          title: "Mergea, pide cambios o parte el PR",
          content:
            "Vuelve a tu nota del primer paso.\n\nSi Bugbot publicó el comentario de tamaño y se saltó la pasada, parte el PR y lanza otra revisión sobre el trozo que quieres mergear. Esa pasada omitida no dejó el diff revisado.\n\nSi quedan hallazgos y el check está en neutral, el merge no está bloqueado por ese check. Tú lo bloqueas mientras haya un archivo fuera de alcance o un cambio que no puedes explicar. Si activaste el fallo por issues sin resolver, failure es la señal del check: resuelve o cierra esos comentarios y deja que la pasada vuelva a publicarse.\n\nSi el diff cumple la pregunta, el alcance y el hecho, y los hallazgos que aceptaste están resueltos en un diff que entiendes, mergea con la estrategia del equipo. Si el enfoque está mal, cierra el PR. Cuando lo abrió un Cloud Agent, el siguiente paso es un brief más cerrado, el de cursor-cloud-agent-primer-pr, y una revisión nueva.\n\nRun only once per PR, si lo tienes activo, se salta los commits posteriores a la primera pasada. Un push nuevo, en ese ajuste, pide otro cursor review o bugbot run si quieres que Bugbot lo mire.",
          whatYouShouldSee:
            "PR mergeado, comentarios de revisión concretos en el hilo, o PR cerrado. Tu nota tiene el hecho marcado.",
          proTip:
            "Guarda el request ID de verbose=true junto al enlace del PR. Es lo que la documentación pide incluir si tienes que reportar que la revisión no corrió.",
          imageDescription:
            "PR listo para merge o con cambios pedidos, y el check Cursor Bugbot visible.",
        },
      ],
      realUseCases: [
        {
          title: "El PR que acaba de abrir un Cloud Agent",
          body: "Llegas desde cursor-cloud-agent-primer-pr con un PR en GitHub. Lees Files changed contra el brief, comentas cursor review desde tu usuario si Bugbot aún no habló, y resuelves cada comentario antes de mergear.",
        },
        {
          title: "Revisión en el agente, antes de abrir el PR",
          body: "En la rama, lanzas /review-bugbot contra la base por defecto. Abres el PR con ese mismo diff. Si el patch ID coincide, Bugbot en el forge deja un comentario de que ese diff ya estaba revisado.",
        },
        {
          title: "PR de otra persona en un repo de equipo",
          body: "Con Bugbot encendido en un repo privado, la revisión automática cubre a todos los contribuidores. Tú sigues leyendo el diff. En un plan individual este caso no entra: Bugbot solo corre en los PR que tú autoras.",
        },
      ],
      commonMistakes: [
        {
          title: "El comentario lo publica un bot",
          body: "cursor review y bugbot run escritos por una cuenta bot o una GitHub App no arrancan la revisión. El comentario tiene que ser de tu usuario.",
        },
        {
          title: "Mergear en cuanto el check dice success",
          body: "success significa que Bugbot no encontró issues y que no quedan comentarios suyos sin resolver. El alcance y el diff los compruebas tú.",
        },
        {
          title: "Esperar que .cursor/rules cambie Bugbot",
          body: "Esos .mdc aplican a Bugbot cuando .cursor/BUGBOT.md los enlaza. El archivo de la raíz .cursor/BUGBOT.md entra siempre.",
        },
        {
          title: "Dar por revisado un PR que Bugbot omitió por tamaño",
          body: "El comentario pide partir el cambio. Esa pasada no registra uso y no deja una revisión del diff.",
        },
        {
          title: "Aceptar Autofix sin abrir el diff",
          body: "Autofix empuja un arreglo con un Cloud Agent. Ese diff se revisa como el PR de origen. En Legacy Privacy Mode Autofix no corre.",
        },
      ],
      conclusion:
        "Revisar un PR con el agente es un circuito corto: criterio escrito, Bugbot encendido en el repo, diff leído, cursor review o /review-bugbot, y una decisión por comentario. El check Cursor Bugbot dice si la pasada encontró issues y si quedan comentarios sin resolver. El merge lo decides tú, con el mismo criterio con el que abrirías el PR de un compañero. El PR de ida, si lo delegas, sigue en cursor-cloud-agent-primer-pr. El fallo que hay que reproducir sigue en cursor-depurar-errores.",
      nextSteps: [
        "Si un hallazgo es un fallo reproducible, síguelo con cursor-depurar-errores.",
        "Si todavía no tienes el PR, ábrelo con cursor-cloud-agent-primer-pr y vuelve aquí a revisarlo.",
        "Effort, Autofix y el modo verbose están en https://cursor.com/docs/bugbot.",
      ],
      takeaway:
        "Criterio escrito, diff leído, cursor review o /review-bugbot, check Cursor Bugbot, y un diff que puedes explicar antes de mergear.",
    },
    en: {
      title: "Cursor: review a pull request with the agent (2026)",
      metaTitle: "Review a pull request with Cursor Bugbot",
      metaDescription:
        "Turn Bugbot on, read the diff, start the review with cursor review or /review-bugbot, and read the Cursor Bugbot check before you merge.",
      excerpt:
        "Bugbot reviews the pull request diff and leaves comments. You read the scope, the check and each finding before you merge.",
      intro:
        "Bugbot is Cursor's pull request review agent: it analyzes the diff and posts comments with an explanation and a fix suggestion. By default it runs on every PR update, and you can also ask for a run. You can also run it from the agent, before you push, with /review-bugbot or /review. The docs are at https://cursor.com/docs/bugbot. This flow assumes a GitHub pull request (on GitHub the app is still listed as Cursor). If a Cloud Agent is going to open the PR, the outbound path is cursor-cloud-agent-primer-pr. If a comment points at a failure you can reproduce, the fix follows cursor-depurar-errores.",
      problem:
        "A «finished» PR is still a diff. Merging because an agent comment showed up, or because the check moved to success, skips the scope read. If the trigger comment comes from a bot account or a GitHub App, Bugbot ignores it and the review looks missing. If the PR is over the size limit, Bugbot posts a comment asking you to split the change, and that run is not a review. And .cursor/rules do not reach Bugbot unless .cursor/BUGBOT.md links them.",
      whatYouWillLearn: [
        "Write down the review bar for one concrete PR",
        "Connect GitHub and turn Bugbot on for the repository",
        "Read Files changed before you ask for the review",
        "Start Bugbot with a PR comment or with /review-bugbot in the agent",
        "Read comments, the summary and the Cursor Bugbot check",
        "Close each finding and leave rules in .cursor/BUGBOT.md",
      ],
      prerequisites: [
        "A Cursor account and a pull request you can comment on (GitHub in this walkthrough)",
        "GitHub connected, or permission to connect it from Integrations in the dashboard (https://cursor.com/docs/integrations/github)",
        "On an individual plan, a PR you authored: that is where Bugbot runs. On a team, a private repo with Bugbot enabled",
        "Enough git to read a diff on Files changed. If the PR does not exist yet, open it first with cursor-cloud-agent-primer-pr",
        "20 minutes of reading and deciding, plus however long the review takes",
      ],
      steps: [
        {
          title: "Pick the PR and write the bar",
          content:
            "Open the pull request you are going to review: one you opened, or the one Cloud Agent left if you followed cursor-cloud-agent-primer-pr. Copy the full URL (github.com/org/repo/pull/N).\n\nIn three lines, write the bar for this review:\n\n1. Question: what had to be true when the work was done (the issue, the brief or the test).\n2. Scope: folders the diff may touch, and folders that stay out.\n3. Done: what you will check yourself in addition to the comments (the diff, and the repo's CI if it already exists).\n\nBugbot analyzes the diff and flags bugs, security issues and code quality problems. The bar above is yours: it is the list you will use to read what Bugbot posts.",
          whatYouShouldSee:
            "The PR URL and a three-line note: question, scope and done.",
          tip: "A Cloud Agent PR is reviewed on GitHub like any other. The link should open github.com/.../pull/N.",
          imageDescription:
            "A GitHub PR open next to a note with question, scope and done.",
        },
        {
          title: "Connect GitHub and turn Bugbot on",
          content:
            "In the dashboard, open Integrations and click Connect next to GitHub, or Manage if it is already connected. Choose All repositories or Selected repositories. On GitHub the app is still listed as Cursor. The integration guide is at https://cursor.com/docs/integrations/github.\n\nThen open Bugbot in Automations and confirm this PR's repository is on. On GitHub, connecting turns Bugbot on for the repositories you grant access to, with one documented exception: the repo stays off when someone who is not a team admin connects an enterprise team, or a team that already had Bugbot on. If the repo shows Request access, it stays off until an admin turns it on.\n\nOn an individual account, Bugbot runs only on PRs you author. On a team, it runs for every contributor to enabled private repositories, whether or not they are on the team. Each review is billed once, to the account that has Bugbot turned on for that repository. Current rates are on the pricing page linked from https://cursor.com/docs/bugbot.",
          whatYouShouldSee:
            "The repository shows as enabled in Bugbot, inside Automations, and the PR belongs to that repo.",
          warning:
            "If the switch is off and you only see Request access, a cursor review comment will not review that repo until an admin enables it.",
          tip: "On public repos, the Public repositories switch in Bugbot team settings decides whether automatic reviews cover PRs from people outside the team and from bots. If no admin has changed it, it is on for teams created before October 22, 2026 and off for teams created since. A manual cursor review or bugbot run does not depend on that switch.",
          imageDescription:
            "Bugbot in Automations with the GitHub repository switched on.",
        },
        {
          title: "Read the diff before you ask for the review",
          content:
            "On the PR, open Files changed. Compare the file list with the scope in your note. Mark what falls outside it: CI, lockfiles, config, tests whose assert disappeared, folders the brief left alone.\n\nIf the change is huge, split it before you launch Bugbot. Bugbot skips PRs over its size limit (measured in changed lines and diff characters) and posts a comment asking you to split the change. A skipped run records no review usage. Files marked linguist-generated in .gitattributes are left out and do not count toward that limit.\n\nThis read is the same one you do when reviewing a Cloud Agent PR in cursor-cloud-agent-primer-pr. Bugbot builds on it: it also reads comments already on the PR, top-level and inline, so it does not repeat them.",
          whatYouShouldSee:
            "A file list that matches your scope, or a short list of files you are going to reject. On a huge PR, the plan is to split it.",
          warning:
            "A comment that asks you to split the PR is a review that did not happen. Bugbot has not reviewed that diff.",
          imageDescription:
            "The Files changed tab with the diff and the scope note beside it.",
        },
        {
          title: "Start the review on the PR or from the agent",
          content:
            "On the PR. If Bugbot has not commented yet, post a comment from your own GitHub user: cursor review or bugbot run. Bugbot ignores those commands when a bot account or a GitHub App posts them. They work on any PR. You need them if you turned on Run only when mentioned, and also when automatic review does not include drafts: on team and enterprise, drafts are included automatically only with Enable reviews on draft PRs in your personal settings.\n\nIn the agent, before you open or update the PR. In chat, type /review-bugbot or /review. Those commands run Bugbot from the agent. The docs place them in the editor from version 3.7, at https://cursor.com/agents and in the cursor-agent CLI. By default, /review-bugbot reviews your branch changes against the default base branch, including committed and uncommitted changes. For a narrower pass, ask it to review only uncommitted changes. If the base is not the default branch, tell the agent which branch to compare against.\n\n/review-bugbot stores the patch ID of that diff. When Bugbot on GitHub, GitLab or Bitbucket sees the same patch ID, it skips the remote review and leaves a comment noting that diff was already reviewed. The use case the docs describe: run /review-bugbot, then open a pull request with the same diff.",
          whatYouShouldSee:
            "A comment from you with cursor review or bugbot run, or the agent running /review-bugbot. Then Bugbot comments, or a note that this diff was already reviewed.",
          warning:
            "The comment has to come from your user. The same text posted by the bot that opened the PR does not start the review. On Bitbucket Data Center, cursor review and bugbot run do not run.",
          tip: "If the run never shows up, comment cursor review verbose=true or bugbot run verbose=true. Bugbot posts the log, which rules it loaded and a request ID.",
          imageDescription:
            "A GitHub comment with the text cursor review, or the agent field with /review-bugbot.",
        },
        {
          title: "Read the comments, the summary and the check",
          content:
            "When the run finishes, look in three places.\n\nInline comments carry the explanation and a fix suggestion. Bugbot already used earlier PR comments so it would not duplicate them.\n\nThe summary. By default, Post PR Summary is In Description: Bugbot writes the summary into the PR description and updates it on each review. In Bugbot Automations you can switch it to a comment or turn it off. On your own PRs, the PR Summaries setting can be On, Off or Use Installation Default.\n\nThe GitHub check is named Cursor Bugbot. success: no issues, and no unresolved Bugbot comments from earlier runs. neutral: findings (the default conclusion), a newer commit cancelled the run, or an internal error. failure: findings, and the check is configured to fail on unresolved issues. Bugbot does not emit a skipped conclusion.\n\nRequiring that check in branch protection makes sure Bugbot ran. Findings, on the default configuration, do not block the merge, because the conclusion is neutral. If fail-on-unresolved-issues is available for your organization and you enable it, unresolved findings produce failure.\n\nBy default the review is incremental: only the changes since the previous Bugbot review. To make every push review the full diff, turn off Incremental Review in Bugbot Automations.",
          whatYouShouldSee:
            "Bugbot comments on the diff, the summary in the description (if you kept the default) and the Cursor Bugbot check on success or neutral.",
          warning:
            "neutral with findings is the normal result of a review that found something. Merge stays available until you enable failing on unresolved issues.",
          tip: "Bugbot does not read the contents of paths that look like credential files: .env, id_rsa, *.pem, credentials.json, *.tfvars and Terraform state. Templates such as .env.example are reviewed. Source that hardcodes a key is reviewed too.",
          imageDescription:
            "A PR with inline comments, a summary in the description and the Cursor Bugbot check.",
        },
        {
          title: "Close each finding with a diff you understand",
          content:
            "Walk the comments one by one. For each, write one sentence: a bug in the diff, a rule you want to keep, or a comment that does not apply to this change.\n\nFix in Cursor opens the finding in the editor. Fix in Web opens it at https://cursor.com/agents. Read the diff that comes back the same way you read the original PR.\n\nAutofix, when it is enabled in Bugbot Automations, spawns a Cloud Agent to fix what Bugbot found, pushes to a new branch or to the PR branch, and comments the result on the original PR. Commit to the existing branch is capped at 3 attempts per PR. On GitHub you can choose a new branch or a commit to the existing branch; your personal settings override the team default on your own PRs. On a stacked PR, whose base is not the repository's default branch, Commit to Existing Branch does not push to your branch: on GitHub the fix lands on a new branch. Autofix needs additional usage available and Storage enabled. It does not run in Legacy Privacy Mode. With Autofix Off, use the Fix in Cursor and Fix in Web links.\n\nIf the finding is a failure you can reproduce, follow cursor-depurar-errores: a real log, hypotheses before edits, a test and a small diff. If GitHub also shows a Cursor Bugbot Autofix check, that check only uses success or neutral.",
          whatYouShouldSee:
            "Every comment with a written decision, and any fix in a diff you can explain. The PR is still unmerged.",
          warning:
            "A patch that empties an assert or touches files outside your scope gets rejected in the diff, the same as in a human review.",
          proTip:
            "success means Bugbot found no issues and no unresolved Bugbot comments remain. You still check the done line in your note.",
          imageDescription:
            "A Bugbot comment with Fix in Cursor and Fix in Web, and a decision note beside it.",
        },
        {
          title: "Leave the review rules in the repo",
          content:
            "If the same kind of comment will come up again, write it in .cursor/BUGBOT.md at the repo root. Bugbot always includes that file. A .cursor/BUGBOT.md inside a folder is included when the review touches files in that folder. Bugbot does not look for a BUGBOT.md outside .cursor/ directories.\n\nProject rules from cursor-reglas-proyecto, the .mdc files in .cursor/rules, do not apply to a Bugbot run unless a .cursor/BUGBOT.md links them with a Markdown link. The link resolves from the directory of the file that contains it. Bugbot ignores URLs, absolute paths and files that are not .md or .mdc. Those linked files are read from the PR's head commit.\n\nEach rule is truncated at 30,000 characters. The combined block included in a review is capped at 100,000. To see what a run included, comment bugbot run verbose=true or cursor review verbose=true: the table flags rules that were truncated or omitted.\n\nOptional: .cursor/config/bugbot.yaml at the root is read from the PR's base branch, the branch the PR merges into. A PR cannot change, with its own copy, how Bugbot reviews it. If the file is missing, Bugbot keeps the same behavior it had without that file.",
          whatYouShouldSee:
            "A short .cursor/BUGBOT.md in the repo, or confirmation that this review does not need a new rule. The verbose=true table, if you asked for it, lists the rules from that run.",
          tip: "A useful rule names a path and a checkable condition. A rule that only says «be careful» does not change the diff.",
          proTip:
            "On a PR comment, @cursor remember followed by the fact you want saved stores it as a learned rule for later reviews. That learning counts toward Bugbot usage, the same as a review.",
          imageDescription:
            "The .cursor/BUGBOT.md file at the repo root, open next to the PR.",
        },
        {
          title: "Merge, request changes or split the PR",
          content:
            "Go back to the note from the first step.\n\nIf Bugbot posted the size comment and skipped the run, split the PR and start another review on the piece you want to merge. The skipped run did not leave the diff reviewed.\n\nIf findings remain and the check is neutral, that check is not blocking the merge. You block it while a file is out of scope or a change is one you cannot explain. If you enabled failing on unresolved issues, failure is the check's signal: resolve or dismiss those comments and let the run post again.\n\nIf the diff meets the question, the scope and the done line, and the findings you accepted are fixed in a diff you understand, merge with the team's strategy. If the approach is wrong, close the PR. When a Cloud Agent opened it, the next step is a tighter brief, the one in cursor-cloud-agent-primer-pr, and a new review.\n\nRun only once per PR, when you have it on, skips commits after the first run. A new push, with that setting, needs another cursor review or bugbot run if you want Bugbot to look at it.",
          whatYouShouldSee:
            "A merged PR, concrete review comments on the thread, or a closed PR. Your note has the done line checked off.",
          proTip:
            "Keep the verbose=true request ID with the PR link. That is what the docs say to include if you need to report that the review did not run.",
          imageDescription:
            "A PR ready to merge or with changes requested, and the Cursor Bugbot check visible.",
        },
      ],
      realUseCases: [
        {
          title: "The PR a Cloud Agent just opened",
          body: "You arrive from cursor-cloud-agent-primer-pr with a PR on GitHub. You read Files changed against the brief, comment cursor review from your user if Bugbot has not spoken, and settle each comment before you merge.",
        },
        {
          title: "A review in the agent, before you open the PR",
          body: "On the branch, you run /review-bugbot against the default base. You open the PR with that same diff. If the patch ID matches, Bugbot on the forge leaves a comment that the diff was already reviewed.",
        },
        {
          title: "Someone else's PR on a team repo",
          body: "With Bugbot on for a private repo, automatic review covers every contributor. You still read the diff. On an individual plan this case does not apply: Bugbot runs only on PRs you author.",
        },
      ],
      commonMistakes: [
        {
          title: "A bot posts the comment",
          body: "cursor review and bugbot run posted by a bot account or a GitHub App do not start the review. The comment has to be from your user.",
        },
        {
          title: "Merging as soon as the check says success",
          body: "success means Bugbot found no issues and no unresolved Bugbot comments remain. You still check scope and the diff.",
        },
        {
          title: "Expecting .cursor/rules to steer Bugbot",
          body: "Those .mdc files apply to Bugbot when .cursor/BUGBOT.md links them. The root .cursor/BUGBOT.md file is always included.",
        },
        {
          title: "Treating a size-skipped PR as reviewed",
          body: "The comment asks you to split the change. That run records no usage and does not leave a review of the diff.",
        },
        {
          title: "Accepting Autofix without opening the diff",
          body: "Autofix pushes a fix with a Cloud Agent. That diff is reviewed like the original PR. In Legacy Privacy Mode Autofix does not run.",
        },
      ],
      conclusion:
        "Reviewing a PR with the agent is a short loop: a written bar, Bugbot on for the repo, the diff read, cursor review or /review-bugbot, and a decision on each comment. The Cursor Bugbot check says whether the run found issues and whether unresolved comments remain. You decide the merge, with the same bar you would use on a teammate's PR. The outbound PR, if you delegate it, stays in cursor-cloud-agent-primer-pr. A failure you have to reproduce stays in cursor-depurar-errores.",
      nextSteps: [
        "If a finding is a reproducible failure, follow it with cursor-depurar-errores.",
        "If you do not have the PR yet, open it with cursor-cloud-agent-primer-pr and come back here to review it.",
        "Effort, Autofix and verbose mode are at https://cursor.com/docs/bugbot.",
      ],
      takeaway:
        "A written bar, the diff read, cursor review or /review-bugbot, the Cursor Bugbot check, and a diff you can explain before you merge.",
    },
  },
};
