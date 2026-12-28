import type { Prompt } from "@/types/content";

const slug = "claude-reescribir-seccion";

export const claudeReescribirSeccion: Prompt = {
  id: slug,
  slug,
  toolSlug: "claude",
  use: "write",
  publishedAt: "2026-12-28",
  lastUpdated: "2026-12-28",
  relatedTutorials: ["claude-escritura-larga", "claude-briefing-documento"],
  relatedComparisons: ["claude-vs-chatgpt-escritura"],
  copy: {
    es: {
      title: "Reescribir una sección con Claude sin perder la voz",
      metaTitle: "Prompt para reescribir una sección con Claude",
      metaDescription:
        "Prompt listo para copiar en Claude: reescribe una sola sección y conserva la voz de un párrafo propio. Incluye la entrada y la sección reescrita.",
      excerpt:
        "Una sección, un párrafo de voz y los hechos del original. Sin rewrite del documento entero y sin tono de folleto.",
      purpose:
        "Sirve cuando una sección de un texto largo está floja y no quieres que Claude alise el resto. Pegas un párrafo que sí enviarías, pegas esa sección y pides solo ese bloque. La respuesta es la sección reescrita, no un artículo nuevo.",
      bestWith:
        "Claude en https://claude.ai, en un chat nuevo, con el documento pegado o adjunto. Si vas a volver al mismo texto, súbelo a un proyecto. El método por capas (mapa, voz con ejemplo, una sección por mensaje) está en claude-escritura-larga. Este prompt es el mensaje de una sección, no el mapa previo.",
      prompt: `Reescribe solo la sección que te indico. No toques el resto del documento.

Párrafo de voz (el que sí enviaría):
[pega aquí un párrafo tuyo]

Sección a reescribir:
[pega aquí la sección, o nómbrala si el documento ya está en el chat]

Qué tiene que quedar igual:
- Hechos, nombres, cifras y citas de la sección original. Cópialos tal cual.
- El registro del párrafo de voz: persona, ritmo y palabras que yo sí uso.

Qué no quiero:
- Tono de comunicado, slogans, adjetivos vacíos, «en un mundo donde», «en definitiva».
- Un rewrite del documento entero.
- Datos, nombres o cifras que no estén en la sección original.

Devuelve solo esto:
1. La sección reescrita, con el mismo título o número.
2. Qué se ha quedado de la voz: rasgos del párrafo de muestra que has conservado.
3. Control: afirmaciones, cifras y nombres que no estaban en la sección original. Si no hay ninguno, escribe «ninguno».

Reglas:
- Si una frase mía es torpe y el hecho se entiende, no la alises solo para que suene «más profesional».
- Si dudas de un dato, déjalo como está y márcalo.
- No reescribas las otras secciones.`,
      example: {
        input: `Ejemplo de entrada. El párrafo de voz y la sección son texto de muestra, no un chat de Claude.

Párrafo de voz:
Cuando el texto se alarga, yo no lo pulo de una vez. Lo dejo, vuelvo al párrafo que sí enviaría y corto lo que suena a folleto. Si una frase mía es torpe, la dejo torpe: el lector reconoce esa torpeza. Lo que no acepto es que me cambien una cifra o me pongan un «en definitiva» al final.

Sección a reescribir (sección 2 del borrador):
La edición de un texto largo debe realizarse de forma gradual. En primer lugar, es recomendable leer el documento completo. A continuación, conviene identificar las repeticiones. Posteriormente, se procede a reescribir. No es necesario reescribir el texto en su totalidad. Se puede trabajar por bloques. Si un bloque ya resulta adecuado, se conserva. Las cifras y los nombres propios no deben modificarse. Si aparece una formulación que el autor no utilizaría, se descarta.`,
        output: `Ejemplo de la forma de la respuesta. No es una salida obtenida en Claude.

Sección 2 — La edición

La edición de un texto largo no se hace de una vez. Primero leo el documento entero. Luego miro qué se repite. Luego reescribo un bloque, no el texto entero. Si el bloque ya está bien, lo dejo. Las cifras no se tocan. Los nombres propios tampoco. Y si aparece una frase que yo no diría, la tiro.

Qué se ha quedado de la voz
- Primera persona y frases cortas, como en el párrafo de muestra.
- El corte seco: «no se tocan», «la tiro». Sin «en definitiva».
- La torpeza útil se queda: no se ha pasado a tono de informe.

Control
- ninguno. No hay cifras, nombres ni afirmaciones nuevas respecto a la sección original.`,
      },
      tweaks: [
        {
          title: "El documento ya está en el chat",
          body: "No pegues otra vez el texto entero. Escribe: «Reescribe solo la sección [número o título]. El párrafo de voz sigue siendo el de arriba. No toques el resto.»",
        },
        {
          title: "Voz de marca, no la tuya",
          body: "Sustituye el párrafo de voz por uno que la marca sí publicaría, y añade una línea que la marca no diría. Pide que conserve el sí y evite el no. Un ejemplo real gana a cinco adjetivos.",
        },
        {
          title: "Después, el control de honestidad",
          body: "Cuando aceptes la sección, pide solo: «Marca afirmaciones, cifras y nombres que no estaban en el original.» El cierre del método está en claude-escritura-larga.",
        },
      ],
    },
    en: {
      title: "Rewrite one section with Claude without losing the voice",
      metaTitle: "Prompt to rewrite one section with Claude",
      metaDescription:
        "A ready-to-copy Claude prompt: rewrite a single section and keep the voice of a paragraph you wrote. Includes the input and the rewritten section.",
      excerpt:
        "One section, one voice paragraph, and the facts from the original. No full-document rewrite, and no brochure tone.",
      purpose:
        "Use it when one section of a long piece is weak and you do not want Claude to flatten the rest. Paste a paragraph you would actually send, paste that section, and ask for that block only. The reply is the rewritten section, not a new article.",
      bestWith:
        "Claude at https://claude.ai, in a new chat, with the document pasted or attached. If you will come back to the same text, put it in a project. The layered method (map, voice from a sample, one section per message) is in claude-escritura-larga. This prompt is the message for one section, not the map that comes first.",
      prompt: `Rewrite only the section I name. Do not touch the rest of the document.

Voice paragraph (the one I would actually send):
[paste a paragraph of yours here]

Section to rewrite:
[paste the section here, or name it if the document is already in the chat]

What must stay the same:
- Facts, names, figures and quotes from the original section. Copy them as written.
- The register of the voice paragraph: person, rhythm, and words I actually use.

What I do not want:
- Press-release tone, slogans, empty adjectives, "in a world where", "in conclusion".
- A rewrite of the whole document.
- Facts, names or figures that are not in the original section.

Return only this:
1. The rewritten section, with the same title or number.
2. What stayed of the voice: traits from the sample paragraph that you kept.
3. Check: claims, figures and names that were not in the original section. If there are none, write "none".

Rules:
- If one of my sentences is clumsy and the fact is clear, do not smooth it just to sound "more professional".
- If you are unsure about a fact, leave it as it is and mark it.
- Do not rewrite the other sections.`,
      example: {
        input: `Example input. The voice paragraph and the section are sample text, not a Claude chat.

Voice paragraph:
When a piece gets long, I do not polish it in one pass. I leave it, I go back to the paragraph I would actually send, and I cut what sounds like a brochure. If one of my sentences is clumsy, I leave it clumsy: the reader recognises that clumsiness. What I will not accept is someone changing a figure or putting "in conclusion" at the end.

Section to rewrite (section 2 of the draft):
The editing of a long text should be carried out gradually. First, it is advisable to read the complete document. Next, it is appropriate to identify repetitions. Subsequently, rewriting is undertaken. It is not necessary to rewrite the text in its entirety. Work can proceed in blocks. If a block is already adequate, it is retained. Figures and proper names must not be modified. If a formulation appears that the author would not use, it is discarded.`,
        output: `Example of the shape of the reply. This is not an output obtained in Claude.

Section 2 — The edit

Editing a long piece is not done in one pass. First I read the whole document. Then I look at what repeats. Then I rewrite one block, not the whole text. If the block is already fine, I leave it. Figures stay as they are. Proper names too. And if a sentence appears that I would not say, I throw it out.

What stayed of the voice
- First person and short sentences, as in the sample paragraph.
- The dry cut: "stay as they are", "I throw it out". No "in conclusion".
- Useful clumsiness stays: it has not been moved into report tone.

Check
- none. There are no new figures, names or claims compared with the original section.`,
      },
      tweaks: [
        {
          title: "The document is already in the chat",
          body: "Do not paste the whole text again. Write: \"Rewrite section [number or title] only. The voice paragraph is still the one above. Do not touch the rest.\"",
        },
        {
          title: "Brand voice, not yours",
          body: "Replace the voice paragraph with one the brand would actually publish, and add a line the brand would not say. Ask it to keep the yes and avoid the no. One real sample beats five adjectives.",
        },
        {
          title: "Then the honesty check",
          body: "When you accept the section, ask only: \"Flag claims, figures and names that were not in the original.\" The close of the method is in claude-escritura-larga.",
        },
      ],
    },
  },
};
