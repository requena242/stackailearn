import type { Prompt } from "@/types/content";

const slug = "cursor-plan-antes-de-editar";

export const cursorPlanAntesDeEditar: Prompt = {
  id: slug,
  slug,
  toolSlug: "cursor",
  use: "code",
  publishedAt: "2027-01-01",
  lastUpdated: "2027-01-01",
  relatedTutorials: ["cursor-como-ide-con-ia"],
  relatedComparisons: [],
  copy: {
    es: {
      title: "Plan de cinco líneas en Cursor antes de editar",
      metaTitle: "Prompt para un plan de cinco líneas en Cursor",
      metaDescription:
        "Prompt listo para copiar en el agente de Cursor: plan de cinco líneas antes de editar, con encargo, alcance, archivos, qué no tocar y cómo se verificará. Incluye un ejemplo.",
      excerpt:
        "Encargo, alcance, archivos, qué no tocar y cómo se verificará. Sin diff todavía.",
      purpose:
        "Sirve cuando vas a pedir un cambio en el repo y todavía no quieres un parche. El primer mensaje pide un plan de cinco líneas. El diff llega solo cuando tú das el OK.",
      bestWith:
        "Cursor en https://cursor.com, en modo Agent, sobre una rama que no sea main. Pega el encargo y las rutas. El método completo (rama, alcance, plan, revisar el diff y correr tú el criterio) está en cursor-como-ide-con-ia. Este prompt es solo el mensaje del plan.",
      prompt: `No edites todavía. No hay diff en este mensaje.

Encargo:
[qué tiene que ser verdad al terminar, en una frase]

Alcance:
[un cambio acotado. No «mejora el código» ni «arregla el módulo»]

Archivos que puedes tocar:
[1 a 3 rutas]

No toques:
[lockfile, CI, tests de otros módulos, .env, generados]

Cómo lo verificaré yo:
[un comando, un test o una reproducción corta]

Primero responde solo con un plan de cinco líneas:
1. Encargo: el resultado, copiado de lo que te he pedido.
2. Alcance: qué entra y qué queda fuera.
3. Archivos: las rutas que abrirías, y ninguna más.
4. Qué no tocar: la lista de arriba, más cualquier archivo que el plan no necesite.
5. Cómo se verificará: el comando o la reproducción que yo lanzo, no un «ya está».

Reglas:
- No apliques parches, no crees archivos y no reescribas el módulo.
- Si el encargo pide más archivos de los permitidos, dilo y para.
- Si falta el criterio de verificación, pídelo. No lo inventes.
- Espera mi OK. El diff llega en el mensaje siguiente, no en este.`,
      example: {
        input: `Ejemplo de entrada. El encargo es de muestra, no un chat abierto en Cursor.

Encargo: en /talleres/, el botón Reservar queda deshabilitado cuando el taller tiene plazas: 0.
Alcance: solo ese estado del botón. No cambies el texto, ni el listado, ni el estilo del resto de la ficha.
Archivos que puedes tocar: src/components/WorkshopCard.tsx, src/app/talleres/page.tsx, src/data/talleres.ts
No toques: el resto del repo, el lockfile, ni los tests de otros módulos.
Cómo lo verificaré yo: abrir /talleres/ con un taller cuya ficha dice plazas: 0 y ver Reservar deshabilitado; abrir otro con plazas distintas de 0 y ver Reservar activo.`,
        output: `Ejemplo de la forma de la respuesta. No es una salida obtenida en Cursor. No hay diff.

No he editado nada.

1. Encargo: en /talleres/, Reservar queda deshabilitado cuando el taller tiene plazas: 0.
2. Alcance: solo ese estado del botón. Quedan fuera el texto, el listado y el estilo del resto de la ficha.
3. Archivos: src/components/WorkshopCard.tsx, src/app/talleres/page.tsx, src/data/talleres.ts.
4. Qué no tocar: el resto del repo, el lockfile y los tests de otros módulos.
5. Cómo se verificará: tú abres /talleres/ con un taller cuya ficha dice plazas: 0 y ves Reservar deshabilitado; abres otro con plazas distintas de 0 y ves Reservar activo.

Espero tu OK. El parche no entra en este mensaje.`,
      },
      tweaks: [
        {
          title: "Ya sabes los archivos",
          body: "Deja las rutas en el hueco y pide que el plan no añada ninguna. Si el plan nombra un archivo que no estaba, devuélvelo. El resto (no editar, cinco líneas, esperar el OK) se queda.",
        },
        {
          title: "El cambio es un bug con stack",
          body: "Pega el error en el encargo y deja el plan igual: todavía sin diff. Las hipótesis y el parche van después, en el prompt cursor-depurar-con-contexto.",
        },
        {
          title: "Cuando el plan ya cuadra",
          body: "Si las cinco líneas nombran el encargo, el alcance, las rutas, lo prohibido y tu comprobación, responde «OK, aplica el plan». El diff, la revisión y el comando que lanzas tú están en cursor-como-ide-con-ia.",
        },
      ],
    },
    en: {
      title: "A five-line plan in Cursor before editing",
      metaTitle: "Prompt for a five-line plan in Cursor",
      metaDescription:
        "A ready-to-copy Cursor agent prompt: a five-line plan before editing, with the job, the scope, the files, what not to touch, and how it will be checked. Includes an example.",
      excerpt:
        "Job, scope, files, what not to touch, and how it will be checked. No diff yet.",
      purpose:
        "Use it when you are about to ask for a change in the repo and you do not want a patch yet. The first message asks for a five-line plan. The diff starts only after you say OK.",
      bestWith:
        "Cursor at https://cursor.com, in Agent mode, on a branch that is not main. Paste the job and the paths. The full method (branch, scope, plan, review the diff, and run the check yourself) is in cursor-como-ide-con-ia. This prompt is the plan message only.",
      prompt: `Do not edit yet. There is no diff in this message.

Job:
[what must be true when this is done, in one sentence]

Scope:
[one bounded change. Not "improve the code" or "fix the module"]

Files you may touch:
[1 to 3 paths]

Do not touch:
[lockfile, CI, tests in other modules, .env, generated files]

How I will check it:
[one command, one test, or a short reproduction]

First, reply with only a five-line plan:
1. Job: the result, copied from what I asked.
2. Scope: what is in, and what stays out.
3. Files: the paths you would open, and no others.
4. What not to touch: the list above, plus any file the plan does not need.
5. How it will be checked: the command or reproduction I run, not an "it's done".

Rules:
- Do not apply patches, do not create files, and do not rewrite the module.
- If the job needs more files than the allowed list, say so and stop.
- If the check is missing, ask for it. Do not invent it.
- Wait for my OK. The diff comes in the next message, not in this one.`,
      example: {
        input: `Example input. The job is sample data, not a chat opened in Cursor.

Job: on /talleres/, the Reserve button stays disabled when the workshop has seats: 0.
Scope: only that button state. Do not change the label, the list, or the rest of the card style.
Files you may touch: src/components/WorkshopCard.tsx, src/app/talleres/page.tsx, src/data/talleres.ts
Do not touch: the rest of the repo, the lockfile, or tests in other modules.
How I will check it: open /talleres/ with a workshop whose card says seats: 0 and see Reserve disabled; open another with seats other than 0 and see Reserve enabled.`,
        output: `Example of the shape of the reply. This is not an output obtained in Cursor. There is no diff.

I have not edited anything.

1. Job: on /talleres/, Reserve stays disabled when the workshop has seats: 0.
2. Scope: only that button state. The label, the list, and the rest of the card style stay out.
3. Files: src/components/WorkshopCard.tsx, src/app/talleres/page.tsx, src/data/talleres.ts.
4. What not to touch: the rest of the repo, the lockfile, and tests in other modules.
5. How it will be checked: you open /talleres/ with a workshop whose card says seats: 0 and see Reserve disabled; you open another with seats other than 0 and see Reserve enabled.

I am waiting for your OK. The patch does not go in this message.`,
      },
      tweaks: [
        {
          title: "You already know the files",
          body: "Put the paths in the blank and ask the plan not to add any. If the plan names a file that was not on the list, send it back. The rest (do not edit, five lines, wait for OK) stays.",
        },
        {
          title: "The change is a bug with a stack",
          body: "Paste the error in the job and keep the same plan: still no diff. Hypotheses and the patch come later, in the prompt cursor-depurar-con-contexto.",
        },
        {
          title: "When the plan already matches",
          body: "If the five lines name the job, the scope, the paths, what is forbidden, and your check, reply \"OK, apply the plan\". The diff, the review, and the command you run are in cursor-como-ide-con-ia.",
        },
      ],
    },
  },
};
