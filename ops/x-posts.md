# Banco de posts para X (valor directo)

Objetivo: 2 posts al día en X. Siempre vía Buffer Free (nunca el composer de x.com).

## Estilo (desde 2026-11-14)

Desde el #60. El siguiente sin usar es el primer número que no lleva `[usado …]` ni `[retirado …]`. El texto del post son las líneas sangradas bajo el número: en un hilo, cada `1/` … `N/` es un post. La línea `<!-- fuente: … -->` no se publica.

- La primera línea es un gancho fuerte, con un tipo distinto en cada post: antes y después, error caro, lo que casi nadie sabe, opinión contundente, lista con promesa o comparativa con veredicto.
- Frases cortas, en segunda persona y con tono de persona real.
- Sin hashtags ni emojis, sin el dominio grok.com, y Grok Bot no se mezcla con grok.com.
- En los hilos, el enlace va solo en el último post.
- Cada post cabe en 280 caracteres con el peso de X (una URL cuenta 23).
- Los datos solo salen del contenido del sitio o de la web oficial; nada de «lo probé yo», cifras o porcentajes inventados ni valoraciones.

## Reglas
- Español. Un truco concreto o un mini hilo (2–4 posts) que salga de un tutorial publicado. No vale solo un titular con enlace.
- Nada de datos inventados: cada truco tiene que estar en el tutorial de origen.
- No escribas el dominio grok.com tal cual en el texto. Pon «Grok».
- El enlace a stackailearn.com va solo en 1 de cada 3 posts, como mucho. En los hilos va en el último post.
- Un post debe caber en 280 caracteres. Máximo 1–2 hashtags.
- Ritmo: 1 post de valor por la mañana y 1 por la tarde. El post de la pieza nueva del día sustituye a uno de los dos.
- Al publicar uno, márcalo con `[usado AAAA-MM-DD]`.
- Desde el #60 manda la sección «Estilo (desde 2026-11-14)».

## Banco inicial

1. [usado 2026-10-15] (notebooklm-primer-briefing) NotebookLM rinde mejor con 3–5 fuentes que con 30. Un cuaderno por entregable, con nombre de proyecto. Si mezclas temas en un cuaderno, las respuestas también se mezclan.
2. [usado 2026-10-17] (notebooklm-primer-briefing, hilo)
   1/ Así saco un briefing fiable con NotebookLM en 10 minutos 🧵
   2/ Pregunta con audiencia y fecha: «Resume para el comité del jueves los 3 riesgos principales».
   3/ Abre cada cita. Lo que no se sostiene en el pasaje original, fuera.
   4/ Studio → documento de briefing. Lo exportas y el entregable lo escribes fuera. Guía: https://stackailearn.com/es/tutorials/notebooklm-primer-briefing/
3. [usado 2026-10-16] (notebooklm-audio-overview) Antes de generar un Audio Overview en NotebookLM, dile en qué centrarse y en qué idioma. Brief si quieres algo rápido, Deep Dive si tienes que repasar el tema. Escúchalo con criterio antes de compartirlo.
4. [usado 2026-10-17] (chatgpt-projects-primer-flujo) Si pegas el mismo contexto en cada chat de ChatGPT, lo que necesitas es un Project: instrucciones y archivos fijos, y todos los chats lo heredan.
5. [usado 2026-10-18] (chatgpt-projects-primer-flujo, hilo)
   1/ ¿ChatGPT Projects, un chat suelto o un GPT? Mi regla:
   2/ Chat suelto: una pregunta puntual.
   3/ Project: un trabajo que dura semanas, con sus archivos e instrucciones.
   4/ GPT: algo que vas a repetir o compartir igual muchas veces. Guía: https://stackailearn.com/es/tutorials/chatgpt-projects-primer-flujo/
6. [usado 2026-10-18] (claude-projects-primer-flujo) En Claude Projects, las instrucciones del proyecto valen más que cualquier prompt largo. Escribe tono, audiencia y qué no hacer, sube 2–3 documentos de referencia y deja de repetirlo en cada chat.
7. [usado 2026-10-19] (claude-briefing-documento) Para un documento largo con Claude, empieza fuera: reúne el contexto, haz un outline y pon reglas de cita. Luego pide sección por sección. Si le pides el documento entero de golpe, te lo devuelve genérico.
8. [usado 2026-10-20] (claude-artifacts-prototipo) ¿Quieres un prototipo con Claude Artifacts? Describe una sola pantalla con sus estados y pide cambios pequeños sobre el artifact. Si le pides «hazme la app», cada vuelta te la reescribe entera.
9. [usado 2026-10-20] (cursor-como-ide-con-ia, hilo)
   1/ Mi método para que el agente de Cursor no rompa el repo:
   2/ Rama nueva y alcance cerrado: «solo este archivo / esta función».
   3/ Antes de tocar nada, que te dé un plan de 5 líneas.
   4/ Revisa el diff como si fuera un PR y pasa tu test. Guía: https://stackailearn.com/es/tutorials/cursor-como-ide-con-ia/
10. [usado 2026-10-21] (cursor-reglas-proyecto) Las reglas de Cursor van versionadas en `.cursor/rules` como archivos `.mdc`. alwaysApply es para lo que debe cumplir siempre, y globs para reglas por carpeta. Si aún usas `.cursorrules`, toca migrar.
11. [usado 2026-10-22] (grok-primer-flujo) Truco con Grok para temas de actualidad: pon la fecha en la pregunta y pídele que separe hechos de opiniones. Lo que importe, contrástalo con ChatGPT o Perplexity.
12. [usado 2026-10-22] (perplexity-investigacion-con-fuentes) En Perplexity, la respuesta es solo el punto de partida. Abre las 2–3 fuentes que sostienen la afirmación clave antes de citarla tú.
13. [usado 2026-10-23] (descript-editar-podcast) En Descript editas el audio editando el texto: borras una frase del transcript y desaparece del audio. Quita muletillas y silencios antes de ponerte con el montaje fino. Guía: https://stackailearn.com/es/tutorials/descript-editar-podcast/
14. [usado 2026-10-24] (suno-variaciones-stems) Regla con Suno: si tres Remix seguidos con el mismo texto no mejoran nada, el problema es el brief y no la suerte. Cambia el tempo, los instrumentos o la letra. Separa los stems solo cuando ya tengas la versión final.
15. [usado 2026-10-24] (midjourney-sref-estilo) En Midjourney, --sref copia la estética (color, textura, luz), no el sujeto. Usa una sola referencia homogénea, nada de collages, y describe el plano en el texto. Sin texto, Style Reference no basta.
16. [usado 2026-10-25] (notion-ai-bases-datos) Columnas de IA en Notion: una sola tarea por columna (resumen, etiqueta o extracción). Prueba el autofill en una vista filtrada con pocas filas antes de lanzarlo sobre cien. Así no llenas tu base de resúmenes incorrectos.
17. [usado 2026-10-25] (elevenlabs-primer-voiceover) En ElevenLabs no hay preview gratis de tu texto: cada Generate gasta caracteres. Prueba la voz con una frase y, si una toma no te convence, reescribe el guion antes de regenerar. Guía: https://stackailearn.com/es/tutorials/elevenlabs-primer-voiceover/
18. [usado 2026-10-26] (chatgpt-memoria-personalizacion) Si trabajas para dos clientes, no los metas en la memoria global de ChatGPT: se mezcla el tono. Un Project por cliente y, al cerrar el encargo, revisa qué ha guardado la memoria.
19. [usado 2026-10-27] (cursor-repo-existente) Primer día con Cursor en un repo que no conoces: abre la raíz, pregunta en Ask archivo por archivo (no «explícame todo el proyecto») y haz el primer cambio con Agent en una rama, nunca en main.
20. [usado 2026-10-27] (cursor-depurar-errores) Depurar con el agente de Cursor: no le digas «arréglalo». Pega el stack trace completo, pídele 3–5 hipótesis de más a menos probable sin tocar código y luego un fix en una rama con 2–3 archivos permitidos. Tu test en la terminal manda, no el chat.
21. [usado 2026-10-28] (perplexity-collections) ¿Buscas Perplexity Collections? Ahora se llaman Projects. Mi regla: si vas a hacer más de dos consultas sobre el mismo tema en una semana, crea un Project, abre un hilo por pregunta y ponles nombres que entiendas a la semana siguiente. El brief lo escribes fuera.
22. [usado 2026-10-29] (capcut-subtitulos-broll) Antes de exportar un short en CapCut, reprodúcelo entero con los Auto captions visibles y corrige nombres propios, cifras y jerga. Luego un solo estilo grande y con contraste, y B-roll solo donde el guion lo pide. Guía: https://stackailearn.com/es/tutorials/capcut-subtitulos-broll/
23. [usado 2026-10-29] (notion-ai-primer-flujo) Notion AI no se usa en un chat vacío. Ábrelo sobre la página de la reunión y pide decisiones, dueños, fechas y preguntas abiertas. Luego borra lo que no se dijo y asigna las tareas en esa misma página.
24. [usado 2026-10-30] (kling-primer-clip) Primer clip con Kling: parte de un still que ya te convence y usa imagen-a-vídeo. En el prompt, solo sujeto + movimiento, sin volver a describir la luz ni el estilo del JPG. Unos 5 s, 2–3 tomas en el modo rápido y te quedas con la mejor.
25. [usado 2026-10-30] (midjourney-variaciones-upscale) En Midjourney, las variaciones exploran y el upscale entrega resolución. No escales un plano que aún no te convence: varía hasta cerrar la composición y haz upscale una sola vez. Guía: https://stackailearn.com/es/tutorials/midjourney-variaciones-upscale/
26. [usado 2026-10-31] (runway-primer-clip) Primer clip con Runway: sube un still que ya te convence y usa imagen-a-vídeo. Prueba en Gen-4 Turbo, 5 s, y escribe solo motion: una acción y un movimiento de cámara. Si las tres tomas fallan igual, cambia el verbo antes de subir de modelo.
27. [usado 2026-10-31] (leonardo-primer-flujo) En Leonardo AI, el error más caro es el formato: fija la relación de aspecto antes de pulsar Generate. Lote de 4, prompt con sujeto, luz y fondo (nada de «cinematic 8K») y una exclusión explícita como «no text on bottle». Upscale solo del keeper.
28. [usado 2026-11-01] (chatgpt-gpts-cuando) ¿Merece la pena un GPT? Solo si repites el mismo rol con reglas estables. Para una pregunta puntual, chat suelto. Para un trabajo de semanas con archivos, un Project. Un GPT por rol, y pruébalo con tres prompts reales antes de compartirlo. Guía: https://stackailearn.com/es/tutorials/chatgpt-gpts-cuando/
29. [usado 2026-11-01] (suno-primer-tema) Primer tema en Suno: prompt de una línea con género, tempo, instrumentos y tema («indie pop midtempo, guitarra acústica y batería suave, letra sobre un viaje en tren de noche»). Cada Create da dos versiones: escúchalas enteras. Si ninguna encaja, reescribe antes de regenerar.
30. [usado 2026-11-02] (cursor-cloud-agent-primer-pr) Antes de lanzar un Cloud Agent de Cursor, escribe el encargo en tres frases: síntoma (qué falla), alcance (qué carpetas puede tocar y cuáles no) y prueba (el comando que debe pasar). Luego revisa Files changed en GitHub como si el PR fuera de un compañero.
31. [usado 2026-11-03] (grok-busqueda-tiempo-real) Actualidad con Grok: pide que cite cada afirmación con su enlace y marque [SIN FUENTE] lo que no lo tenga. Un post de X prueba que alguien lo dijo, no que sea un hecho. Abre dos fuentes antes de usar nada. Guía: https://stackailearn.com/es/tutorials/grok-busqueda-tiempo-real/
32. [usado 2026-11-03] (claude-analizar-pdf) Con un PDF largo en Claude, no empieces con «resúmeme esto». Pide antes un mapa en tabla: sección, páginas e idea principal. Compáralo con el índice y luego pregunta por partes, con la página citada en cada respuesta. Guía: https://stackailearn.com/es/tutorials/claude-analizar-pdf/
33. [usado 2026-11-04] (claude-escritura-larga) Para editar un texto largo con Claude sin perder tu voz: pega un párrafo que sí enviarías en vez de cinco adjetivos y pide «reescribe solo la sección 2». Al final: «marca afirmaciones, cifras y nombres que no estaban en el original».
34. [usado 2026-11-05] (midjourney-prompts-que-funcionan) En Midjourney, quita «cinematic, 8k, masterpiece» del prompt. Escribe el plano: sujeto, ángulo, luz, fondo y una exclusión, y fija el --ar según dónde irá la imagen (9:16 stories, 4:5 feed, 16:9 web). Luego cambia una sola cosa por iteración: luz o cámara.
35. [usado 2026-11-05] (chatgpt-primeros-pasos) Briefing de cuatro líneas para ChatGPT: objetivo, audiencia, formato y restricciones. Debajo, los hechos en viñetas, y cierra con «si te falta un dato, pregunta o escribe [FALTA]». Esa última línea cambia más el resultado que pedirle «sé profesional».
36. [usado 2026-11-06] (chatgpt-projects-organizar-trabajo) Un Project de ChatGPT que dura semanas se convierte en un cajón si no lo ordenas. Un chat por subtarea con nombre claro, 4–8 archivos canónicos sin copias viejas y Branch chat para probar otro enfoque sin perder el hilo original.
37. [usado 2026-11-07] (elegir-modelo-texto) Antes de elegir modelo, completa esta frase: «Necesito [entregable] para [audiencia]». Si no puedes, el problema es el encargo, no el chat. Y si el entregable lleva citas, empieza por Perplexity y abre tú cada enlace. Guía: https://stackailearn.com/es/tutorials/elegir-modelo-texto/
38. [usado 2026-11-07] (chatgpt-analizar-excel) Antes de pedir conclusiones sobre un Excel en ChatGPT, pide un mapa: hojas, filas, columnas y vacíos. Contrasta tres celdas con el archivo. Si el mapa no cuadra, paras: no calcules nada todavía.
39. [usado 2026-11-08] (notebooklm-vs-perplexity-investigacion) NotebookLM y Perplexity no cubren el mismo tramo. Perplexity cuando aún no tienes el material: mapa con citas y dos fuentes abiertas. NotebookLM cuando las fuentes ya están elegidas y quieres cita al pasaje.
40. [usado 2026-11-08] (grok-vs-claude-diario) Grok o Claude para el día: Grok si el día es un recap o actualidad; Claude si el entregable es un documento que vas a reescribir. Combo habitual: contraste en Grok, la pieza final en Claude. Guía: https://stackailearn.com/es/compare/grok-vs-claude-diario/
41. [usado 2026-11-09] (gemini-workspace-primer-flujo) Gemini en Gmail: no empieces con «contesta este correo». Abre Pregunta a Gemini sobre el hilo y pide solo un resumen con decisiones, fechas y nombres, con «no consta» donde no haya dato. Contrástalo con los mensajes y luego pide el borrador.
42. [usado 2026-11-10] (hermes-agent-primer-flujo) Primer día con Hermes Agent: instala, elige un modelo con al menos 64K de contexto y comprueba un chat real («resume este directorio en 5 viñetas»). Si algo falla, hermes doctor antes que nada. El gateway de Telegram o Slack, el segundo día.
43. [usado 2026-11-10] (chatgpt-alternativas) ¿ChatGPT, Claude o Grok? Antes de abrir un chat, escribe el encargo en cuatro líneas: entregable, audiencia, tono y lo que no quieres. Pega el mismo bloque en cada herramienta y quédate con el borrador que menos tengas que reescribir. Guía: https://stackailearn.com/es/tutorials/chatgpt-alternativas/
44. [usado 2026-11-11] (alternativas-midjourney) Antes de cambiar Midjourney por otra herramienta, escribe el brief en cuatro líneas: sujeto y encuadre, luz y fondo, formato y restricciones. ¿Texto legible en la imagen? Prueba ChatGPT. ¿El still acabará siendo un clip? Runway. ¿Grid y estilo? Midjourney.
45. [usado 2026-11-12] (hermes-agent-segundo-flujo) Para probar el gateway de Hermes Agent en Telegram, no mandes «hola». Pide algo comprobable: «lista los archivos de este directorio y dime cuál parece el entrypoint». Si responde con nombres reales, las tools remotas funcionan. Guía: https://stackailearn.com/es/tutorials/hermes-agent-segundo-flujo/
46. [usado 2026-11-12] (grok-bot-primera-rutina) Antes de programar una rutina en Grok Bot, elige un trabajo que ya te haya salido igual dos veces a mano. Escribe la intención (objetivo, formato, límites y dónde parar), no una lista de clics, y prográmala en horario laborable, nunca de madrugada.
47. [usado 2026-11-13] (grok-bot-segundo-teammate) Antes de crear un segundo teammate en Grok Bot, escribe la frase del Bot 1 y la del Bot 2. Si el oficio nuevo es solo otro tono, amplía las instrucciones del primero. ¿El segundo necesitaría herramientas o riesgos que el primero no debería tocar? Si no, quédate en uno.
48. [usado 2026-11-14] (cursor-vs-v0-prototipo) ¿Cursor o v0 para prototipar una web? v0 si aún no hay repo: un prompt o captura y preview en Vercel. Cursor si la web ya es un repo y el prototipo debe quedar como un diff que puedes rechazar. Combo habitual: la primera versión clicable en v0 y el pulido en Cursor.
49. [retirado 2026-11-14: estilo antiguo] (claude-projects-vs-chatgpt-projects) Claude o ChatGPT Projects: Claude para docs largos con tono uniforme e instrucciones y archivos compartidos. ChatGPT si varios hilos se apoyan en el historial del mismo Project. En Claude, un chat no recuerda otro si no lo vuelcas al conocimiento. Guía: https://stackailearn.com/es/compare/claude-projects-vs-chatgpt-projects/
50. [retirado 2026-11-14: estilo antiguo] (perplexity-preparar-reunion, hilo)
   1/ Antes de abrir Perplexity para una reunión, escribe en el doc: «El [fecha] decidimos [decisión] con [audiencia]. Hoy no cerramos [fuera de alcance].» Sin esa frase, la búsqueda se convierte en un tema. Si no puedes nombrar la decisión, todavía no toca buscar. 🧵
   2/ No pidas «prepárame la reunión»: devuelve un discurso. Pregunta con la fecha, excluye listados de afiliados y posts sin fecha, y pide separar hecho, estimación y opinión. La primera respuesta es el mapa, no el texto que vas a leer en voz alta.
   3/ Sigue en la misma sesión. Abre dos fuentes y anota título, autor o institución y fecha: si no puedes fecharlas, no entran. Government, Academic o Trusted describen el dominio, no la frase. Pide tres preguntas abiertas, cada una con su cita. Sin cita, no entra.
   4/ La hoja se escribe fuera del chat: la decisión, 4–6 afirmaciones con título y fecha de la fuente, huecos, las tres preguntas y «No diremos». El botón Copy no es la hoja. Antes de entrar, contrasta la cifra con la pestaña de la fuente, no con el resumen.
51. [retirado 2026-11-14: estilo antiguo] (zapier-ai-vs-make) ¿Zapier o Make? Flujo corto, disparador y pocas acciones, sin canvas: Zapier. Si el mismo disparo se ramifica, transformas JSON o iteras listas: Make, con router e inspección de bundles. La IA no sustituye definir disparador, permisos y qué pasa si falla un paso.
52. [retirado 2026-11-14: estilo antiguo] (gemini-vs-chatgpt-diario) Gemini si el día pasa por Gmail, Drive, Docs o Calendar: adjunta el archivo. Workspace no «ya sabe» un doc que no compartiste. ChatGPT para variantes en un Project. Citas solo de PDFs que tú subiste: NotebookLM. Guía: https://stackailearn.com/es/compare/gemini-vs-chatgpt-diario/
53. [retirado 2026-11-14: estilo antiguo] (notebooklm-vs-chatgpt-projects) Paquete cerrado de PDFs o notas, cita al pasaje y sin mezclar la web: NotebookLM. Un cuaderno por tema; mezclar temas diluye las citas. ChatGPT Projects si además redactas y varios hilos heredan las instrucciones. Un archivo que no está en el Project no se recuerda.
54. [retirado 2026-11-14: estilo antiguo] (ideogram-vs-midjourney-tipografia) Si el titular va dentro del JPG, Ideogram: escríbelo entre comillas y descarta las variantes con errores antes de retocar el estilo. Midjourney si el texto lo añades tú: letras y logos en la imagen suelen fallar. No publiques un cartel sin leerlo letra a letra.
55. [retirado 2026-11-14: estilo antiguo] (v0-vs-lovable-ui) Landing de campaña: v0. Pide secciones y modo claro/oscuro, y copia el código a tu Next en Vercel. Demo con CRUD y login: Lovable y Supabase; revisa permisos antes de datos sensibles. Luego endurece el diff en Cursor. Guía: https://stackailearn.com/es/compare/v0-vs-lovable-ui/
56. [retirado 2026-11-14: estilo antiguo] (claude-vs-chatgpt-escritura) Documento largo, con secciones, tono uniforme y varias pasadas: Claude. Primer borrador, variantes de tono o un Custom GPT que repites: ChatGPT. Combo habitual: esbozo en ChatGPT y edición fina en Claude. No publiques el primer borrador sin esa pasada.
57. [retirado 2026-11-14: estilo antiguo] (grok-bot-vs-hermes-agent) Grok Bot no es el chat de Grok: es un teammate con ordenador en la nube si el trabajo acaba en mail, docs o un panel. Hermes Agent si el entregable es un script, un diff o un bot en Telegram, en tu máquina. Sin oficio claro, Grok Bot improvisa y ensucia la máquina compartida.
58. [retirado 2026-11-14: estilo antiguo] (elevenlabs-vs-suno) ElevenLabs: voz hablada, guion de 30–90 s ya cerrado. Suno: música, con género, tempo y tema; no pegues un guion de locución. Mismo clip: Runway el vídeo, ElevenLabs la voz, Suno el fondo. El montaje, en un editor. Guía: https://stackailearn.com/es/compare/elevenlabs-vs-suno/
59. [retirado 2026-11-14: estilo antiguo] (chatgpt-vs-perplexity) Perplexity para acotar hechos: abre al menos dos fuentes y mira fecha y autor. Pasa a ChatGPT cuando ya tienes 3 hechos verificados y toca redactar o variar el tono. Si pegas el párrafo de Perplexity en el informe, publicas al intermediario, no la fuente.

60. [usado 2026-11-14] (descript-editar-podcast, hilo de 3)
   1/ De 15 minutos de entrevista a un episodio de 12. Sin tocar la waveform.
   2/ En Descript borras la intro repetida y dos tangentes en el transcript. El audio se recorta detrás. Remove filler words, una sola vez. Luego lo escuchas: el oído manda.
   3/ Studio Sound al máximo deja la voz metálica. Úsalo con moderación. MP3 al host el mismo día.

   Guía: https://stackailearn.com/es/tutorials/descript-editar-podcast/
   <!-- fuente: tutorial descript-editar-podcast, caso «Entrevista de 15 minutos a episodio de 12»: intro repetida y dos tangentes, el audio se recorta al borrar texto, Remove filler words una vez y escuchar, Studio Sound metálico si va al máximo, MP3 al host el mismo día. -->
61. [usado 2026-11-15] (zapier-ai-primera-automatizacion, hilo de 3)
   1/ Publish en Zapier no es un simulacro. Si el destino es Gmail, el correo sale de verdad.
   2/ Un prompt de «automatiza mi trabajo con ChatGPT» deja que Copilot te elija la app, el evento y los campos. Publicar ese borrador manda texto de tu hoja a la API de OpenAI.
   3/ Antes de pulsar Publish: una frase clara, una fila real, el campo bien mapeado y el Data out leído.

   Guía: https://stackailearn.com/es/tutorials/zapier-ai-primera-automatizacion/
   <!-- fuente: tutorial zapier-ai-primera-automatizacion. La prueba de la acción de Gmail se ejecuta de verdad. Un prompt «automatiza mi trabajo con ChatGPT» deja a Copilot la app, el evento y los campos; publicar envía el texto de la hoja a la API de OpenAI. Antes de Publish: una frase, una fila real, el campo mapeado y Data out leído. -->
62. [usado 2026-11-15] (midjourney-variaciones-upscale, suelto)
   Acabas de hacer upscale en Midjourney a ~2048 px. Si ahora pulsas Pan, Zoom Out o Edit/Vary Region, te lo devuelve a SD. Y vuelves a gastar el upscale.

   Lo documenta V8.2. Si tocas la imagen HD con esas herramientas, otra vez Upscale Subtle.

   https://stackailearn.com/es/tutorials/midjourney-variaciones-upscale/
   <!-- fuente: tutorial midjourney-variaciones-upscale. En V8.2 el upscale pasa a ~2048 px en el lado largo. Pan, Zoom Out o Edit/Vary Region sobre HD lo devuelven a SD; hay que volver a Upscale Subtle. -->
63. [usado 2026-11-16] (chatgpt-vs-perplexity, suelto)
   Dejad de usar ChatGPT para investigar. No es un buscador.

   Para acotar hechos, Perplexity: abre al menos dos fuentes y mira fecha y autor. ChatGPT entra cuando ya tienes esos datos y toca redactar o cambiar el tono.

   https://stackailearn.com/es/compare/chatgpt-vs-perplexity/
   <!-- fuente: comparativa chatgpt-vs-perplexity. Perplexity para acotar hechos y abrir fuentes; ChatGPT para redactar o variar el tono. La FAQ lo trata como respuesta con citas frente al hábito de redactar. Abrir al menos dos fuentes y mirar fecha y autor: comparativa y tutorial perplexity-preparar-reunion. -->
64. [usado 2026-11-17] (tools, hilo de 4)
   1/ Midjourney no tiene un plan gratuito útil a largo plazo. Estas 5 sí lo tienen. Cubren imagen, voz, música, subtítulos y documentos.
   2/ Ideogram: carteles con texto, con tier gratuito. CapCut: subtítulos, también con tier gratis. Revisa los límites actuales en cada sitio.
   3/ ElevenLabs: voz, plan gratis con créditos mensuales limitados. Suno: unos 50 créditos al día (~10 canciones), con marca de agua y sin derechos comerciales.
   4/ NotebookLM: gratis con cuenta de Google, con límites que pueden cambiar. Solo trabaja con las fuentes que tú le subes.

   Directorio: https://stackailearn.com/es/tools/
   <!-- fuente: ficha midjourney: no hay plan gratuito útil a largo plazo. Ficha ideogram: tier gratuito. Ficha capcut: tier gratuito con captions. Ficha elevenlabs: plan gratuito con créditos mensuales limitados. Ficha suno: unas 50 créditos diarios (~10 canciones), marca de agua, sin derechos comerciales. Ficha notebooklm: gratis con cuenta de Google, límites que pueden cambiar, solo con las fuentes que subes. -->
65. [usado 2026-11-17] (ideogram-vs-midjourney-tipografia, suelto)
   Para un cartel con titular, Midjourney pierde. Gana Ideogram, y no por poco.

   En Midjourney las letras suelen fallar o distorsionarse. En Ideogram escribes el copy entre comillas y descartas las variantes con errores.

   https://stackailearn.com/es/compare/ideogram-vs-midjourney-tipografia/
   <!-- fuente: comparativa ideogram-vs-midjourney-tipografia. En Midjourney letras y logos suelen fallar o distorsionarse. FAQ del cartel: Ideogram, copy entre comillas y descartar variantes con errores. -->
66. [usado 2026-11-18] (cursor-depurar-errores, suelto)
   De «arréglalo» a un diff de 2–3 archivos. En Cursor el agente no edita hasta que hay hipótesis.

   Pega el stack trace entero. Pide 3–5 causas, de más a menos probable, sin código. El fix va en una rama. El test lo corres tú.

   https://stackailearn.com/es/tutorials/cursor-depurar-errores/
   <!-- fuente: tutorial cursor-depurar-errores. «Arregla el error» sin log. Hipótesis: 3–5 causas, de más a menos probable, sin código. Alcance: 2–3 archivos en una rama. El test lo corres tú en la terminal. -->
67. [usado 2026-11-19] (claude-analizar-pdf, hilo de 3)
   1/ «Resúmeme este PDF» es el error caro. Claude te devuelve un texto fluido y no sabes qué página lo sostiene.
   2/ Sube el PDF y pide un mapa en tabla: sección, páginas, idea principal. Compáralo con el índice. Si falta una sección, dilo antes de preguntar.
   3/ Cada respuesta cita la página. Si no está en el documento, que escriba [NO ESTÁ EN EL DOCUMENTO]. Las cifras las compruebas tú en el PDF.

   Guía: https://stackailearn.com/es/tutorials/claude-analizar-pdf/
   <!-- fuente: tutorial claude-analizar-pdf. «Resúmeme este PDF» da un texto fluido sin página. El mapa es una tabla (sección, páginas, idea principal) que se compara con el índice. Cada respuesta cita la página; si no está, [NO ESTÁ EN EL DOCUMENTO]. Las cifras se comprueban en el PDF. -->
68. [usado 2026-11-19] (suno-variaciones-stems, suelto)
   No pidas Get Stems en el plan gratis de Suno. No es la versión B del Create.

   Remix y Extend están en la ficha de la keeper, en Library. Los stems piden Pro o Premier y gastan créditos aparte. En Free no hay stems ni derechos comerciales.

   https://stackailearn.com/es/tutorials/suno-variaciones-stems/
   <!-- fuente: tutorial suno-variaciones-stems. Get Stems no está en Free y no es la versión B de Create. Remix y Extend salen de la ficha en Library. Stems piden Pro o Premier y consumen créditos aparte. Free: sin stems ni derechos comerciales. -->
69. [usado 2026-11-20] (notion-ai-bases-datos, suelto)
   Deja de rellenar Notion a mano, fila a fila. Pegar el CSV en otro chat tampoco sirve.

   Una columna de IA, una tarea: resumen, etiqueta o extracción. Prueba el autofill en una vista filtrada. Si inventa un paso que no está en las columnas, paras.

   https://stackailearn.com/es/tutorials/notion-ai-bases-datos/
   <!-- fuente: tutorial notion-ai-bases-datos. Rellenar a mano o pegar el CSV en otro chat se desactualiza. Una tarea por columna de IA: resumen, etiqueta o extracción. Autofill primero en una vista filtrada. Si inventa un paso que no está en las columnas, no pases a lote. -->
70. [usado 2026-11-21] (runway-primer-clip, hilo de 4)
   1/ Cuatro reglas y sales con un clip de 5 s en Runway. Sin texto-a-vídeo a la primera.
   2/ El still ya manda. Imagen-a-vídeo, no texto-a-vídeo. Modelo de prueba: Gen-4 Turbo.
   3/ Prompt de motion: una acción y una cámara. Duración de 5 s. Dos o tres tomas.
   4/ Te quedas con el gesto que se lee. Si las tres fallan igual, cambia el verbo antes de subir de modelo.

   Guía: https://stackailearn.com/es/tutorials/runway-primer-clip/
   <!-- fuente: tutorial runway-primer-clip. Still en imagen-a-vídeo, no texto-a-vídeo. Pruebas en Gen-4 Turbo, 5 s. Prompt: una acción y una cámara, 2–3 tomas. Si las tres fallan igual, cambia el verbo antes de subir de modelo. -->
71. [usado 2026-11-21] (grok-vs-claude-diario, suelto)
   Para el recap del día, Claude pierde. Gana Grok.

   Grok si hoy es actualidad o un mensaje corto. Claude si el entregable es un documento que vas a reescribir. El contraste, en Grok. La pieza que envías, en Claude.

   https://stackailearn.com/es/compare/grok-vs-claude-diario/
   <!-- fuente: comparativa grok-vs-claude-diario. Grok si el día es un recap, actualidad o un mensaje corto. Claude si el entregable es un documento que vas a reescribir. Combo: contraste en Grok, la pieza que envías en Claude. -->
72. [usado 2026-11-22] (notebooklm-primer-briefing, suelto)
   De diez PDFs sueltos a un briefing que puedes auditar. NotebookLM no busca en la web.

   Un cuaderno, 3–5 fuentes del mismo tema. Pregunta con audiencia y fecha. Abre cada cita. Lo que no está en el pasaje, fuera. El briefing sale de Studio.

   https://stackailearn.com/es/tutorials/notebooklm-primer-briefing/
   <!-- fuente: tutorial notebooklm-primer-briefing. El fallo es subir diez PDFs al azar. No busca en la web. 3–5 fuentes del mismo tema. Pregunta con audiencia y fecha. Abre cada cita y quita lo que no está en el pasaje. El briefing se genera en Studio. -->
73. [usado 2026-11-22] (leonardo-primer-flujo, hilo de 3)
   1/ En Leonardo, el formato mal puesto es el error caro. No lo arreglas con un upscale: regeneras.
   2/ Antes de Generate, fija la relación de aspecto (4:5, 9:16 o 16:9) y un lote de 4. Sujeto, luz y fondo. Una exclusión: «no text on bottle». Nada de «cinematic 8K».
   3/ Iteras un solo eje: luz o fondo. Upscale solo del keeper. Cuatro upscales del mismo fallo multiplican tokens y no te dejan entregable.

   Guía: https://stackailearn.com/es/tutorials/leonardo-primer-flujo/
   <!-- fuente: tutorial leonardo-primer-flujo. El formato incorrecto es el error más caro: se fija antes de Generate. Relación de aspecto, lote de 4, sujeto luz y fondo, exclusión «no text on bottle», sin «cinematic 8K». Un solo eje. Upscale solo del keeper: cuatro upscales del mismo error multiplican tokens. -->
74. [usado 2026-11-23] (elevenlabs-primer-voiceover, suelto)
   En ElevenLabs no hay preview gratis de tu texto. Cada Generate gasta un crédito por carácter.

   Prueba la voz con una frase. Si no convence, reescribe esa frase antes de regenerar. Guion de 4–6 frases. Voz de biblioteca, no una clonación.

   https://stackailearn.com/es/tutorials/elevenlabs-primer-voiceover/
   <!-- fuente: tutorial elevenlabs-primer-voiceover. No hay preview gratis del texto: Generate gasta 1 crédito por carácter. Prueba con una frase y reescribe antes de regenerar. Guion de 4–6 frases. Voz de biblioteca, no clonación. -->
75. [usado 2026-11-24] (perplexity-preparar-reunion, suelto)
   Deja de copiar la respuesta de Perplexity al orden del día. Ese párrafo no sostiene una cifra.

   Escribe antes la decisión, la audiencia y lo que hoy no cierras. Abre dos fuentes y anota título, autor o institución, y fecha. La hoja se escribe fuera.

   https://stackailearn.com/es/tutorials/perplexity-preparar-reunion/
   <!-- fuente: tutorial perplexity-preparar-reunion. Copiar la respuesta al orden del día deja la cifra sin origen. Antes: decisión, audiencia y lo que no se cierra. Abre dos fuentes y anota título, autor o institución, y fecha. La hoja se escribe fuera del chat. -->
76. [usado 2026-11-24] (capcut-subtitulos-broll, hilo de 3)
   1/ Tres pasos y publicas el short. En CapCut, exportar sin leer los subtítulos te deja los nombres mal.
   2/ Proyecto 9:16. Auto captions en el idioma que hablas. Reproduce el clip entero y corrige nombres, cifras y jerga.
   3/ Un solo estilo, grande y con contraste. El B-roll va donde el guion lo pide, no de relleno. Luego exportas el MP4.

   Guía: https://stackailearn.com/es/tutorials/capcut-subtitulos-broll/
   <!-- fuente: tutorial capcut-subtitulos-broll. Proyecto 9:16, Auto captions en el idioma hablado, reproducir entero y corregir nombres, cifras y jerga. Un estilo grande y con contraste. B-roll solo donde el guion lo pide. Export MP4 después. -->
77. [usado 2026-11-25] (v0-vs-lovable-ui, suelto)
   Para una landing de campaña, Lovable sobra. Gana v0.

   Pides secciones y modo claro/oscuro, y copias el código a tu Next en Vercel. CRUD y login para una demo: Lovable, con Supabase. Revisa permisos antes de meter datos sensibles.

   https://stackailearn.com/es/compare/v0-vs-lovable-ui/
   <!-- fuente: comparativa v0-vs-lovable-ui. Landing de campaña: v0, secciones, modo claro/oscuro y el código a un Next en Vercel. CRUD y login: Lovable con Supabase, revisando permisos antes de datos sensibles. -->
78. [usado 2026-11-26] (gemini-workspace-primer-flujo, suelto)
   De «contesta este correo» a un borrador que puedes señalar. En Gmail, Gemini no empieza en el chat suelto.

   Abre Pregunta a Gemini sobre ese hilo. Pide el resumen: decisiones, fechas, nombres. Si no hay dato, «no consta». Contrástalo con los mensajes.

   https://stackailearn.com/es/tutorials/gemini-workspace-primer-flujo/
   <!-- fuente: tutorial gemini-workspace-primer-flujo. No empieces con «contesta este correo» ni en gemini.google.com. Pregunta a Gemini sobre el hilo: resumen de decisiones, fechas y nombres, con «no consta» donde no haya dato. Contrasta con los mensajes antes del borrador. -->
79. [usado 2026-11-26] (zapier-ai-vs-make, suelto)
   Un Zap con muchos pasos por disparo te penaliza en tareas. Si se ramifica, el sitio es Make.

   Zapier si es corto: un disparador y pocas acciones, sin canvas. Make si transformas JSON o iteras listas. El disparador y el fallo los defines tú.

   https://stackailearn.com/es/compare/zapier-ai-vs-make/
   <!-- fuente: comparativa zapier-ai-vs-make. Muchos pasos por disparo penalizan tareas en Zapier. Zapier: flujo corto, disparador y pocas acciones, sin canvas. Make: el disparo se ramifica, transformas JSON o iteras listas. La IA no sustituye definir disparador, permisos y qué pasa si falla un paso. -->
87. [usado 2026-11-27] (claude-auditar-contrato, hilo de 3)
   1/ «Resúmeme este contrato» es el error caro. Claude te devuelve un texto fluido y no señala la cláusula.
   2/ Prompt listo para copiar:

   Audita este contrato para quien lo firma. Devuelve obligaciones de cada parte, plazos y penalizaciones, cláusulas desequilibradas y qué falta. Si un dato no está, escribe [NO ESTÁ]. No des consejo legal.
   3/ Entrada: el PDF. Resultado: una lista por cláusula, no un resumen. Lo que no está queda marcado.

   https://stackailearn.com/es/prompts/claude-auditar-contrato/
   <!-- fuente: prompt claude-auditar-contrato. El prompt de la ficha pide obligaciones, plazos, cláusulas desequilibradas y huecos, con [NO ESTÁ EN EL DOCUMENTO] y sin consejo legal. El ejemplo de resultado es una lista por cláusula del anexo, no un resumen. -->
88. [usado 2026-11-28] (chatgpt-notas-a-correo, suelto)
   De notas de reunión a un correo que puedes enviar.

   Prompt para ChatGPT:

   Convierte estas notas en un correo: asunto, qué se decidió y qué pides. Si falta un dato, escribe [FALTA]. No inventes dueños ni fechas.

   Resultado: un correo corto, con [FALTA] donde la nota calla.
   <!-- fuente: prompt chatgpt-notas-a-correo. El prompt convierte notas en correo y plan, marca [FALTA] y no inventa dueños ni fechas. El ejemplo deja los precios como [FALTA] y no convierte en tarea la idea del filtro. -->
89. [usado 2026-11-28] (perplexity-investigar-competidor, hilo de 3)
   1/ Lo que casi nadie hace en Perplexity: pedir el mapa y prohibir el informe.
   2/ Prompt listo para copiar:

   Investiga a [competidor] para [audiencia], con fecha de hoy. Separa Hecho, Estimación y Opinión. Cada hecho lleva fuente, fecha y URL. Sin listados top 10. No redactes el informe.
   3/ Entrada: el nombre y la decisión. Resultado: un mapa con citas. La hoja la escribes tú, fuera del chat.

   https://stackailearn.com/es/prompts/perplexity-investigar-competidor/
   <!-- fuente: prompt perplexity-investigar-competidor. Pide mapa con Hecho, Estimación u Opinión, fuente con fecha y URL, sin top 10 ni informe final. El ejemplo no copia una cifra de precio: hay que abrir la página. -->
90. [usado 2026-11-29] (cursor-depurar-con-contexto, suelto)
   Deja de decirle «arréglalo» a Cursor.

   Prompt:

   No edites. Te pego el error, lo que esperaba y 2 archivos. Dame 3 hipótesis, de más a menos probable, sin código, y el comando para comprobarlas.

   Resultado: hipótesis primero. El diff, cuando tú lo pidas.
   <!-- fuente: prompt cursor-depurar-con-contexto. El primer mensaje no edita: hipótesis de más a menos probable, archivos permitidos y el comando lo lanza quien escribe. El diff llega al decir «aplica la hipótesis N». -->
91. [usado 2026-11-29] (lovable-primer-prompt-sin-alcance, hilo de 3)
   1/ Login, pagos y admin. Tres cosas que el primer prompt de Lovable no debe pedir.
   2/ Prompt listo para copiar:

   Primera versión de [nombre]: [una frase], para [quién], solo estas pantallas: [1 o 2]. Fuera: login, base de datos, pagos y admin. Datos de ejemplo en el prompt. Al acabar, dime qué has dejado fuera.
   3/ Resultado: una preview de esas pantallas, no una app entera. Publicar es otro paso.

   https://stackailearn.com/es/prompts/lovable-primer-prompt-sin-alcance/
   <!-- fuente: prompt lovable-primer-prompt-sin-alcance. El primer mensaje nombra 1 o 2 pantallas y deja fuera login, base de datos, pagos y admin. El ejemplo acaba en preview, sin publicar. -->
92. [usado 2026-11-30] (notebooklm-briefing-de-fuentes, suelto)
   Para un briefing con cita, ChatGPT pierde. Gana NotebookLM.

   Prompt:

   Responde solo con las fuentes de este cuaderno. Audiencia, fecha y pregunta. Cada frase con su fuente. Si no está, escribe [NO ESTÁ EN LAS FUENTES].

   Resultado: un briefing citado. Lo que no subiste, no entra.
   <!-- fuente: prompt notebooklm-briefing-de-fuentes. NotebookLM responde solo con las fuentes del cuaderno, cita cada afirmación y marca [NO ESTÁ EN LAS FUENTES]. No busca en la web. -->
80. [usado 2026-12-01] (ideogram-primer-flujo, suelto)
   Magic Prompt reescribe tu póster antes de que lo veas. En Ideogram viene encendido y puede traducir tu prompt al inglés.

   Apágalo antes de Generate. Elige Ideogram 4.5 o 4.0: en Auto no hay interruptor. El titular, entre comillas y cerca del inicio.

   https://stackailearn.com/es/tutorials/ideogram-primer-flujo/
   <!-- fuente: tutorial ideogram-primer-flujo. Magic Prompt empieza encendido y puede traducir el prompt al inglés. Auto no tiene el interruptor; 4.5 y 4.0 sí. Texto entre comillas y cerca del inicio del prompt. -->
81. [usado 2026-12-01] (make-primera-automatizacion, suelto)
   No actives el escenario de Make a ciegas. El horario cambia cuántas veces se comprueba la hoja, y cada chequeo de Watch New Rows es 1 operación.

   Antes: una fila de muestra, Run once y leer las burbujas. Activate scenario va el último.
   <!-- fuente: tutorial make-primera-automatizacion. El intervalo cambia el consumo del disparador; Watch New Rows cuenta 1 operación por chequeo. Fila de muestra, Run once y leer burbujas; Activate scenario solo después. -->
82. [usado 2026-12-02] (ideogram-primer-flujo, suelto)
   Una letra mal en el póster de Ideogram no obliga a repetirlo todo. Si la escena te vale, abre Studio y usa Layerize text: el texto pasa a capas editables.

   Es beta y falla con letra decorativa: verás «No text layers were created». Revisa el fondo reconstruido.
   <!-- fuente: tutorial ideogram-primer-flujo. Studio > Layerize text da capas editables; está en beta; con letra estilizada puede salir No text layers were created; revisar palabras y fondo reconstruido. -->
83. [usado 2026-12-03] (claude-escritura-larga, suelto)
   «Reescribe esto» le quita la voz a tu texto. Claude lo deja en tono de comunicado y a veces cambia cifras.

   Pide primero el mapa: tesis, secciones, repeticiones. Pega un párrafo tuyo como ejemplo de voz. Reescribe una sección por mensaje.

   https://stackailearn.com/es/tutorials/claude-escritura-larga/
   <!-- fuente: tutorial claude-escritura-larga. Un rewrite global alisa repeticiones útiles, cambia cifras y deja un registro único. Primero el mapa (tesis, secciones, repeticiones y frases flojas) sin reescribir. Voz fijada con un párrafo de ejemplo, no con adjetivos. Una sección por mensaje. -->
84. [usado 2026-12-03] (chatgpt-analizar-excel, suelto)
   «Analízame este Excel» da un resumen que suena cerrado y no cuadra. ChatGPT lee .xls, .xlsx y .csv, pero no firma el número.

   Una sola tabla, cabeceras en la fila 1, sin preámbulo. Pide el mapa de columnas y contrasta tres cifras en el original.

   https://stackailearn.com/es/tutorials/chatgpt-analizar-excel/
   <!-- fuente: tutorial chatgpt-analizar-excel. Acepta .xls, .xlsx y .csv. El primer resumen mezcla totales que no cuadran. Una sola tabla con cabeceras en la fila 1; borrar el preámbulo del CSV exportado. Pedir mapa de hojas y columnas y contrastar tres cifras en el archivo. -->
85. [usado 2026-12-04] (cursor-cloud-agent-primer-pr, hilo de 3)
   1/ Delegar un cambio a Cursor Cloud Agent sin que te devuelva un PR enorme. Tres pasos.
   2/ Encarga un objetivo acotado: un fix de test, un typo en docs o un bug con síntoma reproducible. Con criterios de éxito, no una receta de líneas.
   3/ El agente trabaja en una rama en la nube y abre el PR. Tú revisas el diff, los checks y el alcance en GitHub antes de mergear, no el párrafo del chat.

   https://stackailearn.com/es/tutorials/cursor-cloud-agent-primer-pr/
   <!-- fuente: tutorial cursor-cloud-agent-primer-pr. Cloud Agent corre en una máquina aislada de Cursor, clona el repo de GitHub y entrega rama y PR. Sin criterios claros hace un PR enorme. Primer encargo acotado: fix de test, typo en docs, bug con síntoma reproducible. Revisar diff, checks y alcance en GitHub antes de mergear. -->
86. [usado 2026-12-05] (hermes-agent-primer-flujo, suelto)
   Si tu bot de Telegram no responde, casi nunca es Telegram. Es un modelo con poco contexto o un setup a medias.

   En Hermes Agent: instala, elige un modelo de 64K o más, comprueba un chat con tools y pasa hermes doctor. El gateway, el segundo día.

   https://stackailearn.com/es/tutorials/hermes-agent-primer-flujo/
   <!-- fuente: tutorial hermes-agent-primer-flujo. Un bot mudo en Telegram casi nunca es Telegram: modelo corto de contexto, setup a medias o gateway sobre un CLI roto. Flujo: install, modelo con ≥64K, chat con tools, doctor; gateway y cron al segundo día. -->
93. [usado 2026-12-05] (midjourney-prompts-que-funcionan, hilo de 3)
   1/ «Cinematic, 8k, masterpiece» es el error caro. Midjourney te devuelve el mismo café de stock.
   2/ Sujeto, ángulo, luz, fondo y una exclusión. Copia este plano:

   [sujeto concreto], [plano y ángulo], [luz], [fondo], sin [exclusión] --ar [9:16, 4:5 o 16:9]
   3/ No elijas el still que más brilla. Elige el que respeta sujeto, ángulo y luz. En la siguiente cambia solo la luz o solo la cámara.

   https://stackailearn.com/es/tutorials/midjourney-prompts-que-funcionan/
   <!-- fuente: tutorial midjourney-prompts-que-funcionan. Orden: sujeto, plano y ángulo, luz, fondo y una exclusión, con --ar según el destino (9:16 stories, 4:5 feed, 16:9 web). Sin cinematic, ultra detailed, masterpiece ni 8k. El grid se elige por sujeto, ángulo y luz. La siguiente iteración cambia un solo eje: luz o cámara. -->
94. [usado 2026-12-06] (v0-primer-prototipo, hilo de 2)
   1/ ¿La app entera o una pantalla? En el primer prompt de v0 gana la pantalla.

   Prompt:

   Primera versión de [pantalla]: [qué hace], para [quién]. Solo estas piezas: [lista]. Datos de muestra. Fuera: login y base de datos. Next.js, TypeScript, Tailwind CSS y shadcn/ui.
   2/ De ese prompt a la preview del sandbox. La URL de producción sale al pulsar Publish.

   https://stackailearn.com/es/tutorials/v0-primer-prototipo/
   <!-- fuente: tutorial v0-primer-prototipo. Start with UI: una pantalla, datos de muestra, sin login ni base de datos, con Next.js, TypeScript, Tailwind CSS y shadcn/ui. La preview corre en el sandbox. La URL de producción aparece al pulsar Publish. -->
95. [usado 2026-12-06] (ideogram-primer-flujo, suelto)
   Casi nadie lo hace en Ideogram: titular en inglés, entre comillas, al principio.

   A poster. At the top, the words "[TITULAR]" in bold sans-serif, [color] on a [fondo].

   Resultado: el titular que coincide. Una letra de más invalida el póster. Apaga Magic Prompt en 4.5 o 4.0.
   <!-- fuente: tutorial ideogram-primer-flujo. Patrón: A poster. At the top, the words "OPEN DAILY" in bold sans-serif, titular entre comillas y cerca del inicio. El texto sale con más precisión en inglés; un acento puede fallar y hay que leerlo letra a letra. Magic Prompt empieza encendido y reescribe el prompt: se apaga en Ideogram 4.5 o 4.0. Auto no tiene ese interruptor. Una letra de más invalida el póster. -->
96. [usado 2026-12-07] (kling-primer-clip, suelto)
   En Kling el JPG ya trae el estilo. El prompt solo trae el gesto.

   Prompt:

   [Sujeto] [un solo movimiento]. Cámara fija. No repitas luz ni estilo.

   Resultado: imagen-a-vídeo, dos o tres tomas de unos 5 s. Si fallan igual, cambia el verbo, no el modo.

   https://stackailearn.com/es/tutorials/kling-primer-clip/
   <!-- fuente: tutorial kling-primer-clip. Imagen-a-vídeo desde un still. Fórmula sujeto + movimiento, sin repetir luz ni estilo. Unos 5 segundos y dos o tres tomas. Si las tres fallan igual, cambia el verbo antes de subir de modo o de duración. -->
97. [usado 2026-12-08] (gemini-workspace-primer-flujo, hilo de 3)
   1/ De «contesta este correo» a una lista que puedes señalar en el hilo.
   2/ Pega esto en Pregunta a Gemini, con el hilo abierto:

   Resume solo este hilo abierto, sin borrador y sin recomendaciones. Lista: decisiones ya tomadas, preguntas abiertas, fechas, nombres y cualquier frase que suene a compromiso. Si no lo ves en el hilo, escribe «no consta».
   3/ No redactes el correo todavía. Señala cada fecha y cada nombre. Lo que no esté se queda en «no consta».

   https://stackailearn.com/es/tutorials/gemini-workspace-primer-flujo/
   <!-- fuente: tutorial gemini-workspace-primer-flujo. Primer mensaje de Pregunta a Gemini, con el hilo abierto: resumen sin borrador ni recomendaciones, con «no consta» si el dato no está. Fechas, nombres y cifras se contrastan con los mensajes antes de redactar. -->
98. [usado 2026-12-08] (grok-bot-primera-rutina, hilo de 2)
   1/ Objetivo, formato, límites y dónde parar:

   Objetivo: [entregable]. Fuentes: [dónde mirar]. Formato: [cómo devolverlo]. No toques producción, envíos ni borrado. Si no hay datos nuevos, responde «sin cambios» en tres líneas. Para en un borrador y espera mi OK.
   2/ Grok Bot no es el chat de Grok. Sale un borrador, en el Bot de ese oficio y en horario laborable. No programes la rutina hasta que te haya salido igual dos veces.

   https://stackailearn.com/es/tutorials/grok-bot-primera-rutina/
   <!-- fuente: tutorial grok-bot-primera-rutina. La intención lleva objetivo, fuentes, formato, límites (producción, envíos, borrado) y parada en un borrador. Si no hay datos nuevos, responder «sin cambios» en tres líneas. Horario laborable, no de madrugada. Grok Bot no es el chat de Grok. -->
99. [usado 2026-12-09] (lovable-primera-app, suelto)
   El error caro en Lovable: enviar con Chat o con Plan.

   Chat no crea el proyecto. Plan no cambia el código. El selector tiene que decir Build.

   Cierra con No login or database yet. La preview no es el sitio en vivo. Ese cambia al pulsar Publish y luego Publish changes.
   <!-- fuente: tutorial lovable-primera-app. En el dashboard, Chat abre un chat y no crea el proyecto. Plan escribe un plan y no cambia el código. El selector tiene que decir Build (Make changes directly). La guía cierra el prompt con No login or database yet. La preview se actualiza al momento. El sitio en vivo cambia al pulsar Publish y luego Publish changes. -->
100. [usado 2026-12-10] (grok-bot-primer-teammate, hilo de 2)
   1/ Casi nadie lee la approval card de Grok Bot.

   Allow once hace esa acción y no guarda regla. Always allow la hace y guarda una regla en Custom Rules. Deny no la hace.
   2/ Oficio de una frase: resumes notas internas. No envías, no publicas y no cambias producción.

   Handoff: contexto, entregable, formato, límites y punto de parada. Este encargo no pide comandos en tu ordenador: Deny once. Always allow ahí cambia el ajuste para todos tus Bots.
   <!-- fuente: tutorial grok-bot-primer-teammate. Allow once hace la acción y no guarda regla. Always allow la hace y guarda una regla Allow en Custom Rules. Deny no la hace. Oficio de ejemplo: «Resumes notas internas. No envías, no publicas y no cambias producción.» Handoff de cinco piezas: contexto, entregable, formato, límites y punto de parada. Si una tarjeta pide comandos en el ordenador local, este primer encargo no lo necesita: Deny once. Always allow en esa pregunta cambia el ajuste para todos tus Bots. -->
101. [usado 2026-12-10] (notebooklm-audio-overview, suelto)
   Tres marcas y un formato. No generes los cuatro el mismo día.

   Anota OK, DUDOSO o NO ESTÁ EN FUENTES. Si la cifra no cuadra, manda el pasaje, no la voz.

   Critique: dos voces que evalúan. Debate: a favor y en contra. Longer solo está en inglés.
   <!-- fuente: tutorial notebooklm-audio-overview. No generes los cuatro formatos el mismo día: uno por objetivo. Anota OK / DUDOSO / NO ESTÁ EN FUENTES. Si una cifra no cuadra, confía en el pasaje citado, no en la voz. Critique: dos voces con evaluación. Debate: a favor y en contra. Longer solo está disponible en inglés. -->
102. [usado 2026-12-11] (cursor-reglas-proyecto, suelto)
   .md en .cursor/rules pierde. Gana .mdc.

   Con alwaysApply en true, globs y description se ignoran. Un glob que no coincide es la causa más común de que la regla no corra.

   Ni Tab ni Inline Edit cargan las reglas del proyecto. La prueba es en Agent.

   https://stackailearn.com/es/tutorials/cursor-reglas-proyecto/
   <!-- fuente: tutorial cursor-reglas-proyecto. Un .md suelto en .cursor/rules no entra: la extensión es .mdc. Con alwaysApply true, globs y description se ignoran. Un glob que no coincide es la causa más común de «esta regla no corre». Tab e Inline Edit no usan las project rules; la prueba es en Agent. -->
103. [usado 2026-12-07] (gemini-vs-claude-diario, suelto)
   Gemini o Claude: no elijas por el modelo, elige por dónde vive tu día.

   Gmail, Drive y un email corto: Gemini, desde el panel del hilo. Un documento que vas a reescribir con tu voz: Claude, con Projects.

   https://stackailearn.com/es/compare/gemini-vs-claude-diario/
   <!-- fuente: comparativa gemini-vs-claude-diario. Gemini si el día pasa por Gmail y Drive y el entregable es corto (panel Pregunta a Gemini sobre el hilo). Claude si el entregable es un documento que vas a reescribir con voz, con Projects. -->

104. [usado 2026-12-09] (cursor-revisar-pr, suelto)
   Cursor review no arranca Bugbot si lo publica un bot.

   El comentario tiene que salir de tu usuario.

   Antes de mergear, deja tu criterio por escrito: qué debía quedar resuelto, qué carpetas puede tocar el diff y qué compruebas tú.

   https://stackailearn.com/es/tutorials/cursor-revisar-pr/
   <!-- fuente: tutorial cursor-revisar-pr. El comentario cursor review o bugbot run tiene que salir de tu usuario: Bugbot lo ignora si lo publica una cuenta bot o una GitHub App. Criterio de revisión en tres líneas: pregunta (qué tenía que quedar resuelto), alcance (carpetas que el diff puede tocar) y hecho (qué compruebas tú además de los comentarios). -->

105. [usado 2026-12-12] (grok-bot-segundo-teammate, suelto)
   Error caro con Grok Bot: crear el Bot #2 sin que el #1 funcione.

   Un primer flujo inestable lo contamina todo.

   Y una sesión abierta del Bot #1 es la causa más común de «leyó el archivo equivocado». Ciérrala antes de pasar el mando.
   <!-- fuente: tutorial grok-bot-segundo-teammate. Errores: crear el Bot #2 antes de que el #1 funcione (un primer flujo inestable contamina todo) y dejar sesiones del Bot #1 abiertas. Varios bots de una cuenta comparten el Agent Computer. Una sesión del Bot #1 abierta mientras el #2 trabaja es la causa más común de «leyó el archivo equivocado» o «envió desde la cuenta incorrecta». Cerrar antes de entregar Agent Computer al #2. -->
106. [usado 2026-12-12] (grok-busqueda-tiempo-real, suelto)
   Un post de X no prueba el hecho. Prueba que alguien lo dijo.

   El hecho vive en la página o el documento que abras. Cita ese enlace, no a Grok.

   Pon la fecha en la pregunta: «qué se publicó el 26 de octubre de 2026» se puede contrastar.

   https://stackailearn.com/es/tutorials/grok-busqueda-tiempo-real/
   <!-- fuente: tutorial grok-busqueda-tiempo-real. Un post de X como prueba del hecho: el post prueba que alguien lo dijo, el hecho vive en la página, el comunicado o el documento que abras. Citar el enlace que abriste; Grok es el camino hasta la fuente. Pregunta sin fecha: «Qué pasa con X» mezcla meses; «Qué se publicó el 26 de octubre de 2026 sobre X» se puede contrastar. -->
107. [usado 2026-12-13] (chatgpt-gpts-cuando, suelto)
   Tres señales de que no necesitas un GPT.

   Es para una sola pregunta. Tus instrucciones son «sé profesional». Subiste veinte PDFs mezclados.

   El GPT compensa cuando repites el mismo rol. Menos archivos y reglas explícitas.
   <!-- fuente: tutorial chatgpt-gpts-cuando. Errores comunes: crear un GPT para una sola pregunta (un chat con buen briefing termina en cinco minutos; el GPT compensa cuando repites el rol) e instrucciones vagas con knowledge dump («Sé profesional» más veinte PDFs mezclados dan respuestas genéricas; menos archivos, reglas explícitas). -->
108. [usado 2026-12-13] (hermes-agent-segundo-flujo, hilo de 2)
   1/ Casi nadie comprueba esto antes del gateway de Hermes: hermes doctor.

   Si algo falla, arréglalo antes de seguir. Telegram no arregla un CLI roto.
   2/ Y no pruebes con «hola». Un saludo no demuestra tools.

   Pide algo que solo se responda leyendo el disco. Si el bot parece online y no contesta a nadie, revisa user ID y token en gateway setup.
   <!-- fuente: tutorial hermes-agent-segundo-flujo. Antes del gateway: hermes doctor; si algo falla, arreglar con hermes model o hermes setup. Gateway antes de un chat local estable: Telegram no arregla un CLI roto. Probar con «hola» no demuestra tools: pedir algo que solo se responda leyendo el disco. Allowlist vacía o token mal copiado: el bot parece online y no contesta a nadie; revisar user ID y token en gateway setup. -->
109. [usado 2026-12-11] (perplexity-vs-gemini-busqueda, suelto)
   Gemini sin botón Sources no es un fallo.

   Según la ayuda de Google, ese botón sale solo cuando la respuesta trae enlaces. Sin botón, esa respuesta no citó nada.

   Perplexity pone citas numeradas en cada respuesta. Las abres antes de usar el dato.

   https://stackailearn.com/es/compare/perplexity-vs-gemini-busqueda/
   <!-- fuente: comparativa perplexity-vs-gemini-busqueda. La ayuda de Google, citada en la pieza: el botón Sources sale cuando hay enlaces; si no está, esa respuesta no trajo enlaces. Perplexity: cada respuesta incluye citas numeradas al original. La fila «Antes de usar el dato» dice que abras la cita. -->

110. [usado 2026-12-14] (notion-ai-primer-flujo, hilo de 3)
   1/ De «resume la reunión» a un acta que puedes tachar.

   Ábrelo en Notion AI sobre la página de la reunión. Un chat vacío no sabe qué se dijo.
   2/ Prompt:

   Lista solo decisiones tomadas, con dueño y fecha límite. Añade preguntas abiertas sin resolver. No hagas un resumen bonito. Si algo no está en mis notas, márcalo [NO DICHO].
   3/ Resultado: viñetas de decisiones con dueño y fecha, y preguntas abiertas. Si tus notas están incompletas, aparece [NO DICHO].
   <!-- fuente: tutorial notion-ai-primer-flujo. «Resume la reunión» produce prosa. Se abre la página de la reunión: un chat vacío no sabe qué se dijo y produce dueños inventados. Prompt: decisiones tomadas, con dueño y fecha límite, preguntas abiertas sin resolver, sin resumen bonito, y [NO DICHO] si no está en las notas. Resultado: viñetas de decisiones con dueño y fecha, y preguntas abiertas; [NO DICHO] si las notas están incompletas. -->
111. [usado 2026-12-15] (kling-vs-runway-clip, suelto)
   Si el still ya es la escena, gana Kling. Si cuentas el coste antes, gana Runway.

   Kling: sujeto y movimiento. Standard Mode es más rápido que Professional Mode.

   Runway: una acción y una cámara. El texto describe el movimiento.

   Ninguno monta el spot.

   https://stackailearn.com/es/compare/kling-vs-runway-clip/
   <!-- fuente: comparativa kling-vs-runway-clip. Kling cuando el still es la escena y diriges al sujeto con sujeto + movimiento; Standard Mode saca el vídeo más rápido que Professional Mode. Runway cuando quieres contar el coste antes de generar: una acción y una cámara; el texto describe el movimiento porque el encuadre ya está en la imagen. Ninguno de los dos monta el spot. -->
112. [usado 2026-12-16] (claude-briefing-documento, hilo de 2)
   1/ No le pidas a Claude el documento entero en el primer mensaje.

   Es la vía rápida hacia cifras inventadas y un tono genérico. Pide solo el esquema.
   2/ Prompt:

   Eres redactor de propuestas B2B. Con el contexto que te doy, propón un outline de secciones con una frase de propósito por sección. No redactes prosa todavía.

   Resultado: secciones numeradas y una frase de propósito por bloque. Sin párrafos de borrador.
   <!-- fuente: tutorial claude-briefing-documento. «Escribe el informe completo» en el primer mensaje es la vía rápida hacia cifras inventadas y un tono genérico. No pidas el documento completo en el primer turno: declara el rol («Eres redactor de propuestas B2B») y pide solo el esquema, un outline con una frase de propósito por sección, sin prosa. Resultado: secciones numeradas y una frase de propósito por bloque, sin párrafos de borrador. -->
113. [usado 2026-12-17] (chatgpt-primeros-pasos, hilo de 3)
   1/ Objetivo, audiencia, formato y restricciones. Con eso el borrador de ChatGPT se puede revisar.

   Añade debajo los hechos. Si un hecho no está, no tiene derecho a inventarlo.
   2/ Pega esto y rellénalo:

   1) Objetivo: qué tiene que conseguir el texto.
   2) Audiencia: quién lo lee y qué sabe ya.
   3) Formato: longitud, estructura, idioma.
   4) Restricciones: lo que no quieres.

   Si te falta un dato, pregunta o escribe [FALTA].
   3/ En la misma frase pide A, B y C: la más directa, la más cálida y la más corta.

   Resultado: bloques A, B y C. Te quedas con una letra. No mezcles frases de varios bloques.
   <!-- fuente: tutorial chatgpt-primeros-pasos. Briefing: objetivo, audiencia, formato y restricciones. Hechos debajo; si un hecho no está, el modelo no tiene derecho a inventarlo. Cierre del prompt: «Si te falta un dato, pregunta o escribe [FALTA]». En la misma frase, versiones A (la más directa), B (la más cálida) y C (la más corta). Resultado: bloques etiquetados A/B/C; eliges una letra y no mezclas frases. -->

114. [usado 2026-12-14] (notion-ai-notas-reunion, suelto)
   Si no abres las citas del resumen de Notetaker, guardas dueños, fechas y frases que el audio no sostiene.

   Pasa el cursor. La cita muestra el fragmento del transcript.

   Dueño, fecha o decisión que el fragmento no sostiene se queda fuera de la nota.

   https://stackailearn.com/es/tutorials/notion-ai-notas-reunion/
   <!-- fuente: tutorial notion-ai-notas-reunion. Publicar el resumen de Notetaker sin abrir las citas guarda dueños, fechas y frases que el audio no sostiene. Al pasar el cursor, la cita muestra el fragmento del transcript. Dueño, fecha o decisión que el fragmento no sostiene se queda fuera de la nota. -->
115. [usado 2026-12-15] (midjourney-vs-leonardo, suelto)
   Lo que casi nadie mira antes de elegir entre Midjourney y Leonardo: el plan gratis.

   Midjourney no lista ninguno. En Leonardo Free tienes 150 tokens al día que no se acumulan, y el modo privado es de pago.
   <!-- fuente: comparativa midjourney-vs-leonardo. Veredicto: Midjourney exige suscripción, midjourney.com/pricing no lista un plan gratuito. En el plan Free de Leonardo la guía How to Generate Images limita la generación a Auto Image o Auto Video, con 150 tokens al día que no se acumulan, y el modo privado es de pago. -->
116. [usado 2026-12-17] (cursor-vs-claude-codigo, suelto)
   Cursor contra Claude para programar es una pregunta mal hecha.

   Claude: diseñar el enfoque y revisar un diff con calma. Cursor: aterrizar el cambio en archivos reales del repo.

   Lo habitual es usar los dos: arquitectura en Claude, aplicar y pulir en Cursor.
   <!-- fuente: comparativa cursor-vs-claude-codigo. Veredicto: Cursor gana cuando el cambio tiene que aterrizar en archivos reales del repo (diffs, refactors, tests con el proyecto indexado). Claude gana para diseñar el enfoque, revisar un diff pegado con calma, leer varios archivos o mantener un proyecto con instrucciones persistentes. Combinación habitual: arquitectura y revisión en Claude, aplicar y pulir en Cursor. -->
117. [usado 2026-12-18] (notion-ai-vs-chatgpt, suelto)
   Tres textos que van a Notion AI y no a ChatGPT.

   Actas. FAQs internas. Resúmenes de una base de datos.

   Si el texto ya tiene página, dueño y contexto en el workspace, escribe ahí. Si empieza en blanco, ChatGPT.

   https://stackailearn.com/es/compare/notion-ai-vs-chatgpt/
   <!-- fuente: comparativa notion-ai-vs-chatgpt. Veredicto: Notion AI cuando el texto ya tiene página, dueño y contexto en el workspace: actas, FAQs internas, resúmenes de una base de datos. ChatGPT cuando el trabajo empieza en blanco, variantes de tono, GPTs guardados, código o brainstorming. -->
118. [usado 2026-12-19] (runway-vs-midjourney-stills, suelto)
   Error caro: sacar stills de campaña con Runway.

   Cada intento compite con créditos de vídeo y la iteración del look es más lenta.

   Para un catálogo de imágenes fijas, Midjourney: grids, variaciones y --sref. Runway, solo si ya tienes un proyecto de motion abierto.
   <!-- fuente: comparativa runway-vs-midjourney-stills. Veredicto: si el entregable es un still, Midjourney gana (grids, variaciones, export en alta resolución; --sref para un look de campaña en serie). Runway puede sacar un frame, pero cada intento compite con créditos de vídeo y la iteración de look es más lenta; usarlo para stills solo con un proyecto de motion abierto; para un catálogo de imágenes fijas no mezclar motores. -->
119. [usado 2026-12-19] (cursor-vs-chatgpt-codigo, suelto)
   Deja de pedirle a ChatGPT que te deje el repo arreglado.

   Ahí diseñas el enfoque, explicas y pegas un snippet. Al archivo lo pasas tú.

   Si el cambio tiene que quedar en el repo, ábrelo en Cursor. Sale como diff en el editor.
   <!-- fuente: comparativa cursor-vs-chatgpt-codigo. Veredicto: ChatGPT para diseñar, explicar y pegar snippets. Cursor cuando el cambio tiene que aterrizar en archivos reales del repo. Aplicar cambios: diffs en el editor frente a copiar y pegar a mano. Riesgo de ChatGPT: código desconectado del repo. -->
120. [usado 2026-12-20] (midjourney-vs-runway, suelto)
   Error caro: generar el clip en Runway con el plano todavía flojo.

   Si el still no existe, empieza en Midjourney. Pasa a Runway cuando ya aguanta y solo falta un gesto o una cámara.

   Sobre un encuadre flojo, el modelo improvisa sujeto, luz y cámara a la vez.
   <!-- fuente: comparativa midjourney-vs-runway. Veredicto: empieza en Midjourney si el plano aún no existe. Pasa a Runway cuando el still ya aguanta y solo falta un gesto o una cámara. FAQ: si no controlas el plano en un still, el modelo de vídeo improvisa sujeto, luz y cámara a la vez. -->
121. [usado 2026-12-20] (grok-vs-chatgpt, suelto)
   Si preguntas qué pasa ahora, abre Grok. Si el trabajo se repite, abre ChatGPT.

   Grok: primera lectura reciente y tono más seco. ChatGPT: GPTs, Projects y variantes del borrador.

   Grok no es Grok Bot. El bot con ordenador es otra ficha.

   https://stackailearn.com/es/compare/grok-vs-chatgpt/
   <!-- fuente: comparativa grok-vs-chatgpt. Veredicto: Grok para una primera lectura de algo reciente o un tono más seco. ChatGPT cuando el trabajo es repetible (GPTs, proyectos) o el entregable es redacción con variantes. FAQ: Grok no es Grok Bot; el bot con ordenador es otra ficha. -->
122. [usado 2026-12-21] (mejores-herramientas-ia-escribir, suelto)
   De elegir por el anuncio a mirar dónde empieza tu texto.

   Si partes de cero y quieres variantes, ChatGPT. Si es un texto largo con tono cuidado, Claude. Si ya vive en la página, Notion AI.

   Para idear desde cero, usa el chat.
   <!-- fuente: comparativa mejores-herramientas-ia-escribir. Veredicto: ChatGPT para borradores y variar tono; Claude para texto largo y tono cuidado; Notion AI donde ya viven las notas. FAQ: el error es elegir por marketing y no por dónde empieza el texto. Para idear desde cero, un chat dedicado. -->
123. [usado 2026-12-22] (mejores-herramientas-ia-estudiar, suelto)
   Cuatro momentos de estudio. Una herramienta para cada uno.

   Temario que ya tienes, con cita al pasaje: NotebookLM. Practicar: ChatGPT. Capítulo largo: Claude. Aún sin fuentes: Perplexity.

   Ninguna hace el examen por ti.
   <!-- fuente: comparativa mejores-herramientas-ia-estudiar. Veredicto: NotebookLM si el temario ya está y quieres cita al pasaje; ChatGPT para practicar; Claude para un capítulo largo; Perplexity cuando aún no tienes las fuentes. FAQ: ninguna hace el examen por ti. -->
124. [usado 2026-12-22] (mejores-herramientas-ia-video, suelto)
   Lo que casi nadie separa en un clip: plano, movimiento y voz.

   Frames y look, en Midjourney. El movimiento, en Runway. La locución de un guion cerrado, en ElevenLabs. No le pidas la música.

   El montaje lo haces tú. Ninguna de las tres lo hace.

   https://stackailearn.com/es/compare/mejores-herramientas-ia-video/
   <!-- fuente: comparativa mejores-herramientas-ia-video. Veredicto: Midjourney para frames y look; Runway para el clip en movimiento; ElevenLabs para locución sobre un guion cerrado. FAQ: ElevenLabs no hace la banda sonora. Ninguna de las tres sustituye el montaje final. -->
125. [usado 2026-12-16] (capcut-vs-descript-video, suelto)
   CapCut o Descript para un vídeo corto: depende de dónde haces el trabajo.

   Manda el plano: CapCut, con Auto captions y B-roll.

   Manda lo dicho: Descript. Borras una palabra y quitas ese momento del vídeo.

   https://stackailearn.com/es/compare/capcut-vs-descript-video/
   <!-- fuente: comparativa capcut-vs-descript-video. Veredicto: CapCut cuando el trabajo es el plano (talking head vertical, subtítulos, corte de B-roll); Descript cuando el trabajo es lo dicho (borrar una palabra quita ese momento del vídeo). -->
126. [usado 2026-12-18] (notebooklm-estudiar-temario, suelto)
   Error caro: preguntar a NotebookLM con todo el temario marcado.

   La respuesta mezcla unidades.

   Deja marcadas solo las fuentes de hoy. Abre la cita en el pasaje. Si la frase no está ahí, no entra en tu hoja de estudio.

   https://stackailearn.com/es/tutorials/notebooklm-estudiar-temario/
   <!-- fuente: tutorial notebooklm-estudiar-temario. Error caro: preguntar al cuaderno entero mezcla unidades. Dejar marcadas solo las fuentes de la unidad, abrir la cita en el pasaje, y si la frase no está en el pasaje no entra en la hoja de estudio. -->
127. [usado 2026-12-23] (perplexity-vs-chatgpt-busqueda, suelto)
   Para una pregunta con fuentes que vas a abrir, ChatGPT pierde. Gana Perplexity.

   Si ya redactas en el mismo hilo y solo contrastas un dato, usa la búsqueda de ChatGPT.

   El fallo habitual: leer el resumen como si fuera la fuente. Abre al menos dos citas.
   <!-- fuente: comparativa perplexity-vs-chatgpt-busqueda. Veredicto: para una pregunta acotada con fuentes que vas a abrir, Perplexity gana. ChatGPT con búsqueda sirve cuando ya estás en un hilo de redacción y solo necesitas contrastar un dato. El fallo habitual: leer el resumen como si fuera la fuente y no abrir dos citas. Hábito: abrir al menos dos fuentes antes de copiar un dato. -->
128. [usado 2026-12-24] (mejor-ia-imagenes, suelto)
   Error caro: sacar stills de campaña con Runway.

   Si el entregable es un moodboard o un still fijo, gana Midjourney.

   Runway saca frames, pero créditos e interfaz están pensados para vídeo. Úsalo para imágenes solo si ya trabajas ahí y necesitas un frame antes de animar.
   <!-- fuente: comparativa mejor-ia-imagenes. Veredicto: para moodboards, concept art, stills de campaña y variaciones de estilo, Midjourney gana. Runway puede sacar stills, pero su interfaz y sus créditos están pensados para vídeo; úsalo para imágenes solo si ya trabajas en Runway y necesitas un frame de partida antes de animar. -->
129. [usado 2026-12-24] (mejores-herramientas-ia-codigo, suelto)
   Tres pasos de código. Una herramienta para cada uno.

   Aplicar el cambio en el repo, con diffs: Cursor. Diseñar el enfoque y pegar un snippet: ChatGPT. Revisar con calma: Claude.

   Lo habitual: diseñar en Claude o ChatGPT y ejecutar en Cursor.
   <!-- fuente: comparativa mejores-herramientas-ia-codigo. Veredicto: Cursor para aplicar cambios en el repo con diffs revisables. ChatGPT para diseñar enfoques y desatascar con snippets. Claude para revisar código con calma y leer varios archivos. Combinación habitual: arquitectura y revisión en Claude o ChatGPT, ejecutar y pulir en Cursor. -->
130. [usado 2026-12-25] (mejores-herramientas-ia-automatizar, suelto)
   Lo que casi nadie separa al automatizar: si el flujo es una línea o se ramifica.

   Línea recta con un paso de modelo: Zapier. Lienzo, JSON o un aviso a dos sitios: Make.

   La IA no deja el flujo listo. Publish tras Data out. Activate tras Run once.

   https://stackailearn.com/es/compare/mejores-herramientas-ia-automatizar/
   <!-- fuente: comparativa mejores-herramientas-ia-automatizar. Veredicto: Zapier para un flujo recto con IA dentro del Zap (Publish solo después de leer Data out). Make para un escenario visual (Run once leído y entonces Activate scenario). Cuando el mismo disparo se ramifica, hay que transformar JSON o el aviso va a dos sitios según un campo, el criterio está en zapier-ai-vs-make. FAQ: la IA no monta el flujo sola. -->
131. [usado 2026-12-26] (gemini-resumir-hilo-gmail, suelto)
   Error caro: pedir «resume este hilo» y dar por cerrado lo propuesto.

   Prompt:
   Resume solo este hilo. Decisiones, fechas y «no consta». Sin respuesta.

   Ejemplo: Lucía propone el taller. Marcos confirma sala y hora. Catering: no consta la cifra.

   https://stackailearn.com/es/prompts/gemini-resumir-hilo-gmail/
   <!-- fuente: prompt gemini-resumir-hilo-gmail. El prompt pide resumir solo el hilo, sin redactar respuesta: decisiones, fechas y «no consta» si falta el dato, sin convertir una propuesta en decisión. Ejemplo: Lucía propone el taller (mensaje 1); Marcos confirma sala y hora (mensaje 2); no consta la cifra del catering. -->
132. [usado 2026-12-26] (elevenlabs-vs-descript-locucion, suelto)
   Lo que casi nadie mira al elegir locución: la lista de español.

   ElevenLabs, en Multilingual v2, lista Spanish (Spain, Mexico). La ayuda de Descript lista solo Spanish (US).

   Si el audio es el entregable, ElevenLabs. Si la voz vive en el vídeo, Descript.

   https://stackailearn.com/es/compare/elevenlabs-vs-descript-locucion/
   <!-- fuente: comparativa elevenlabs-vs-descript-locucion. Multilingual v2 de ElevenLabs lista Spanish (Spain, Mexico). La ayuda de Descript lista solo Spanish (US). Veredicto: ElevenLabs si el entregable es el audio; Descript si la locución vive dentro del vídeo o del episodio. -->
133. [usado 2026-12-27] (notebooklm-vs-chatgpt-projects, suelto)
   Para un paquete cerrado con cita al pasaje, ChatGPT Projects pierde. Gana NotebookLM.

   Si además redactas y varios hilos heredan instrucciones, usa un Project.

   NotebookLM solo usa lo que subes. Un archivo que no está en el Project no se recuerda.

   https://stackailearn.com/es/compare/notebooklm-vs-chatgpt-projects/
   <!-- fuente: comparativa notebooklm-vs-chatgpt-projects. Veredicto: NotebookLM para un conjunto fijo de material con citas al pasaje, sin mezclar la web. ChatGPT Projects cuando además redactas entregables y varios hilos heredan instrucciones. NotebookLM: solo lo que subes al cuaderno. Riesgo de ChatGPT Projects: asumir que recuerda un archivo que no está en el Project. -->
134. [usado 2026-12-27] (claude-vs-chatgpt-escritura, suelto)
   Elegir un solo chat para escribir es un error.

   Primer borrador y variantes de tono: ChatGPT. Informe largo, secciones y varias pasadas: Claude.

   Combo habitual: esbozo en ChatGPT, edición fina en Claude. No publiques el primer borrador.

   https://stackailearn.com/es/compare/claude-vs-chatgpt-escritura/
   <!-- fuente: comparativa claude-vs-chatgpt-escritura. Veredicto: ChatGPT para el primer borrador rápido y muchas variantes de tono. Claude para un informe largo con secciones claras, tono uniforme y varias pasadas. Combo habitual: esbozo en ChatGPT, edición fina en Claude. Riesgo de ChatGPT: publicar el primer borrador sin pasada de edición. -->
135. [usado 2026-12-28] (midjourney-still-producto, suelto)
   Error caro: cambiar la luz, el fondo y el ángulo en la misma ronda.

   En el still de producto, mueve una sola variable. Si pruebas otra luz, deja sujeto, plano, fondo y exclusiones.

   El nombre, el precio y el texto de la ficha no van en el JPG. Se montan después.
   <!-- fuente: prompt midjourney-still-producto. Una variable por ronda. La misma pieza, otra luz: deja sujeto, plano, fondo y exclusiones. El nombre del producto, el precio y el texto de la ficha se montan después, en diseño. -->

136. [usado 2026-12-29] (notion-ai-notas-reunion, suelto)
   Publicar el resumen de Notetaker sin abrir las citas guarda frases que el audio no sostiene.

   Antes de transcribir, deja en Notes la agenda y qué hay que decidir. No escribas ahí lo que quieres que haya pasado.

   Al parar, la cita manda. El acta viene después.
   <!-- fuente: tutorial notion-ai-notas-reunion. Publicar el resumen de Notetaker sin abrir las citas guarda dueños, fechas y frases que el audio no sostiene. Escribe la agenda en Notes antes de transcribir. Error: escribir en Notes lo que quieres que haya pasado. La cita manda. El acta viene después, en la misma página. -->

137. [usado 2026-12-29] (kling-vs-runway-clip, suelto)
   Para el primer clip con el coste escrito, Kling pierde. Gana Runway.

   Gen-4 Turbo: 5 créditos por segundo. Una acción, una cámara, 5 segundos.

   Si el still es la escena y diriges al sujeto con «sujeto + movimiento», usa Kling.
   <!-- fuente: comparativa kling-vs-runway-clip. Veredicto: para el primer clip cuando quieres contar el coste antes de generar (una acción, una cámara, 5 segundos), Runway. Gen-4 Turbo, 5 créditos por segundo. Para el primer clip cuando el still es la escena y diriges al sujeto con sujeto + movimiento, Kling. -->

138. [usado 2026-12-30] (gemini-vs-claude-diario, suelto)
   Si el día ya está en Gmail y Drive, no abras otro chat para un email corto.

   Gemini: email, acta corta, checklist o plan. Claude: el informe que vas a reescribir por capas.

   El panel de Gmail no es el chat de gemini.google.com. Ese chat no ve el hilo abierto.
   <!-- fuente: comparativa gemini-vs-claude-diario. Veredicto: Gemini cuando el día pasa por Gmail, Drive, Docs o Calendar y el entregable es corto (email, acta, checklist o plan). Claude cuando el entregable es un documento, un informe o un texto que vas a pasar varias veces, reescritura por capas. En el ordenador, Pregunta a Gemini es el panel del hilo, no el chat de gemini.google.com: ese chat no ve el hilo abierto. -->

139. [usado 2026-12-31] (claude-reescribir-seccion, suelto)
   Lo que casi nadie pide al aceptar una sección: el control.

   Cuando la des por buena, pide solo: «Marca afirmaciones, cifras y nombres que no estaban en el original.»

   Si una frase tuya es torpe y el hecho se entiende, que no la alise para que suene más profesional.
   <!-- fuente: prompt claude-reescribir-seccion. Después, el control de honestidad: «Marca afirmaciones, cifras y nombres que no estaban en el original.» Si una frase mía es torpe y el hecho se entiende, no la alises solo para que suene «más profesional». -->

140. [usado 2026-12-31] (gemini-resumir-hilo-gmail, suelto)
   Error caro: pegar la URL del correo en la aplicación Gemini.

   La ayuda avisa de que puede inventar o usar un correo más antiguo. Conecta Google Workspace y nombra Gmail.

   Si el panel Pregunta a Gemini no está, pega el hilo. No pegues la URL.
   <!-- fuente: prompt gemini-resumir-hilo-gmail. En la aplicación Gemini, conecta Google Workspace, nombra Gmail y no pegues la URL del correo: la ayuda avisa de que puede inventar o usar un correo más antiguo. Si el panel no está, pega el hilo. -->

141. [usado 2027-01-01] (notion-ai-notas-reunion, suelto)
   En una videollamada, el navegador puede dejarte sin la otra voz.

   Notion documenta que en el navegador solo entra el micrófono. Con auriculares, no transcribe a las demás personas.

   Usa la app de escritorio: captura el micrófono y el audio del sistema.
   <!-- fuente: tutorial notion-ai-notas-reunion. En una videollamada usa la app de escritorio: captura el micrófono y el audio del sistema. En el navegador solo entra el micrófono; con auriculares, Notion documenta que no transcribe a las demás personas. -->

142. [usado 2027-01-02] (midjourney-still-producto, suelto)
   No apiles cinematic, masterpiece ni 8k en un still de producto.

   Rellena sujeto, luz, fondo y lo que no debe salir. Los parámetros van al final.

   Si el nombre tiene que leerse dentro del JPG, este still no lo resuelve.
   <!-- fuente: prompt midjourney-still-producto. No apiles cinematic, masterpiece ni 8k. Rellena sujeto, luz, fondo y lo que no debe salir. Los parámetros van al final. Si el nombre tiene que leerse dentro del JPG, esta pieza no lo resuelve: ideogram-vs-midjourney-tipografia. -->

143. [usado 2027-01-02] (chatgpt-mapa-excel, suelto)
   Si el CSV empieza con un título, no lo trates como cabecera.

   Dilo en el hueco de la hoja: «La cabecera no está en la fila 1.» Pide que marque esas filas y que no las use como datos.

   Si hay varias hojas, nombra la que importa: «Lista las demás hojas y no las uses.»
   <!-- fuente: prompt chatgpt-mapa-excel. Si las primeras filas son un título o un preámbulo, dilo en el hueco de la hoja: «La cabecera no está en la fila 1.» Pide que marque esas filas y que no las trate como datos. Varias hojas: nombra la hoja en el hueco. Añade: «Lista las demás hojas y no las uses.» -->

144. (cursor-revisar-pr, suelto)
   Error caro: mergear un PR porque el check de Bugbot dice success.

   success significa que Bugbot no encontró issues y que no quedan comentarios suyos sin resolver. El alcance y el diff los compruebas tú.
   <!-- fuente: tutorial cursor-revisar-pr. Mergear en cuanto el check dice success: success significa que Bugbot no encontró issues y que no quedan comentarios suyos sin resolver. El alcance y el diff los compruebas tú. -->

145. (elevenlabs-vs-descript-locucion, suelto)
   Si el entregable es el audio, gana ElevenLabs. Si la voz vive dentro del proyecto que editas, gana Descript.

   ElevenLabs: guion cerrado, una voz, un archivo que luego pegas en el clip.

   Descript: el guion se escribe en el proyecto, o una toma grabada se sustituye por una voz.
   <!-- fuente: comparativa elevenlabs-vs-descript-locucion. Veredicto: para una locución cuyo entregable es el audio — un guion ya cerrado, una voz, un archivo que luego pegas en el clip — ElevenLabs. Para una locución que tiene que vivir dentro de un vídeo o un episodio que ya editas por texto — el guion se escribe en el proyecto, o una toma grabada se sustituye por una voz — Descript. -->

146. (notebooklm-estudiar-temario, suelto)
   Preguntar al cuaderno entero mezcla unidades.

   En NotebookLM, marca solo las fuentes de la unidad de hoy y desmarca el resto.

   Abre la cita en el pasaje antes de guardar lo que vas a repasar.
   <!-- fuente: tutorial notebooklm-estudiar-temario. Preguntar al cuaderno entero, o copiar la guía de estudio sin abrir la cita, mezcla unidades y deja afirmaciones que el pasaje no sostiene. En el panel Fuentes, marca solo las lecturas de la unidad de hoy y desmarca el resto. Abrir la cita en el pasaje. -->

147. (cursor-plan-antes-de-editar, suelto)
   Si el plan de Cursor nombra un archivo que no le diste, devuélvelo.

   Deja las rutas en el hueco y pide que el plan no añada ninguna.

   El resto se queda: no editar todavía, cinco líneas y esperar tu OK.
   <!-- fuente: prompt cursor-plan-antes-de-editar. Ya sabes los archivos: deja las rutas en el hueco y pide que el plan no añada ninguna. Si el plan nombra un archivo que no estaba, devuélvelo. El resto (no editar, cinco líneas, esperar el OK) se queda. -->

148. (claude-reescribir-seccion, suelto)
   Una sección floja no es motivo para reescribir el documento entero.

   Pega un párrafo que sí enviarías, pega esa sección y pide solo ese bloque.

   La respuesta es la sección reescrita, no un artículo nuevo.
   <!-- fuente: prompt claude-reescribir-seccion. Sirve cuando una sección de un texto largo está floja y no quieres que Claude alise el resto. Pegas un párrafo que sí enviarías, pegas esa sección y pides solo ese bloque. La respuesta es la sección reescrita, no un artículo nuevo. -->

149. (cursor-revisar-pr, suelto)
   Si Bugbot pide partir el PR, esa pasada no cuenta como revisión.

   Pasa cuando el PR supera el límite de tamaño. Parte el cambio y vuelve a pedir la revisión.
   <!-- fuente: tutorial cursor-revisar-pr. Si el PR supera el límite de tamaño, Bugbot deja un comentario pidiendo partir el cambio y esa pasada no cuenta como revisión. -->

150. (gemini-resumir-hilo-gmail, suelto)
   Si el archivo de Drive y el hilo no dicen lo mismo, no dejes que Gemini elija.

   Añádelo con Añadir fuentes y pide que escriba qué dice cada uno.

   Aunque Fuentes liste el archivo, la ayuda avisa de que puede omitir una fuente o citar un documento que no sostiene la frase.
   <!-- fuente: prompt gemini-resumir-hilo-gmail. Si el alcance está en un Documento, una Hoja, una Presentación o un PDF ya subido a Drive, añádelo con Añadir fuentes. Pide que, si el archivo y el hilo no coinciden, escriba qué dice cada uno y no elija. Aunque Fuentes liste el archivo, la ayuda avisa de que Gemini puede omitir una fuente, citar un documento que no sostiene la frase o inventarse una fuente. -->
