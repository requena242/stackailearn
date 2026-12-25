import type { Prompt } from "@/types/content";

const slug = "midjourney-still-producto";

export const midjourneyStillProducto: Prompt = {
  id: slug,
  slug,
  toolSlug: "midjourney",
  use: "create",
  publishedAt: "2026-12-25",
  lastUpdated: "2026-12-25",
  relatedTutorials: [
    "midjourney-prompts-que-funcionan",
    "midjourney-variaciones-upscale",
    "midjourney-sref-estilo",
  ],
  relatedComparisons: [
    "runway-vs-midjourney-stills",
    "ideogram-vs-midjourney-tipografia",
    "midjourney-vs-leonardo",
  ],
  copy: {
    es: {
      title: "Still de producto para una ficha en Midjourney",
      metaTitle: "Prompt de Midjourney para un still de producto",
      metaDescription:
        "Prompt listo para copiar en Midjourney: un still de producto para una ficha, con sujeto, luz, fondo y lo que hay que excluir. Incluye un plano de ejemplo.",
      excerpt:
        "Un plano de ficha: un producto, una luz, un fondo y una lista de exclusiones. El nombre y el precio se montan después, en diseño.",
      purpose:
        "Sirve cuando la ficha necesita un still del producto y aún no hay foto. Rellena sujeto, luz, fondo y lo que no debe salir, y pega esa línea. El JPG es el plano. El titular, el precio y el legal no van dentro de la imagen. No apiles cinematic, masterpiece ni 8k.",
      bestWith:
        "Midjourney en la web (https://www.midjourney.com), barra Imagine de Create, o Discord. Hace falta suscripción. Pega el prompt con los huecos ya rellenados. Los parámetros van al final, con un espacio antes de los guiones y sin puntuación dentro del parámetro: https://docs.midjourney.com/hc/en-us/articles/32859204029709-Parameter-List. En la web, el menú Image también deja fijar la relación de aspecto: https://docs.midjourney.com/hc/en-us/articles/33390732264589-Creating-on-Web. --no pide lo que no quieres ver. El método del plano (sujeto, luz, exclusión, un grid) está en midjourney-prompts-que-funcionan. Si el nombre tiene que leerse dentro del JPG, esta pieza no lo resuelve: ideogram-vs-midjourney-tipografia.",
      prompt: `[sujeto: un solo producto, material, color y tamaño si lo sabes], [plano y ángulo], [luz: de dónde viene y cómo de suave es], [fondo y superficie], still de producto para una ficha de catálogo --ar [formato de la ficha] --no [exclusiones separadas por espacio: manos letras logotipos]`,
      example: {
        input: `Ejemplo de plano. No es una foto ni un still generado.

Sujeto: frasco de vidrio ámbar de 50 ml, tapón negro mate, etiqueta en blanco sin letras.
Plano: tres cuartos, cámara a la altura del frasco.
Luz: ventana suave desde la izquierda.
Fondo: paño de lino crudo; detrás, desenfocado.
Exclusión: manos, letras, logotipos, gotas de agua, otros envases.
Formato de la ficha: 4:5.`,
        output: `Ejemplo de la forma del prompt y del plano. No es una imagen generada en Midjourney.

Plano
- Sujeto: frasco de vidrio ámbar de 50 ml, tapón negro mate, etiqueta en blanco sin letras.
- Plano: tres cuartos, cámara a la altura del frasco.
- Luz: ventana suave desde la izquierda.
- Fondo: paño de lino crudo; detrás, desenfocado.
- Exclusión: manos, letras, logotipos, gotas de agua, otros envases.
- Formato: 4:5.

Prompt para pegar
frasco de vidrio ámbar de 50 ml, tapón negro mate, etiqueta en blanco sin letras, plano tres cuartos a la altura del frasco, luz de ventana suave desde la izquierda, paño de lino crudo, fondo desenfocado, still de producto para una ficha de catálogo --ar 4:5 --no manos letras logotipos gotas envases

Qué no entra en este still
- El nombre del producto, el precio y el texto de la ficha: se montan después, en diseño.
- Una segunda luz, un segundo ángulo o un segundo producto.`,
      },
      tweaks: [
        {
          title: "Fondo de ficha, no de bodegón",
          body: "Cambia solo el fondo: «fondo continuo gris claro, sin atrezzo, sombra corta bajo el frasco». Deja sujeto, plano y luz como están. El --ar de la ficha no se toca.",
        },
        {
          title: "La misma pieza, otra luz",
          body: "Deja sujeto, plano, fondo y exclusiones. Cambia solo la línea de luz, por ejemplo «luz dura desde la derecha, sombra marcada en el lino». Una variable por ronda, como en midjourney-prompts-que-funcionan.",
        },
        {
          title: "Cuando el grid ya respeta el plano",
          body: "Elige la celda que guarda sujeto, luz y fondo. Luego variaciones o upscale: el flujo está en midjourney-variaciones-upscale. Si la serie pide el mismo look, midjourney-sref-estilo.",
        },
      ],
    },
    en: {
      title: "Product still for a listing in Midjourney",
      metaTitle: "Midjourney prompt for a product listing still",
      metaDescription:
        "A ready-to-copy Midjourney prompt: a product still for a listing, with subject, light, background, and what to leave out. Includes an example shot.",
      excerpt:
        "A listing shot: one product, one light, one background, and a list of exclusions. The name and the price are set later, in design.",
      purpose:
        "Use it when the listing needs a still of the product and there is no photo yet. Fill in subject, light, background, and what must stay out, then paste that line. The JPG is the shot. The headline, the price, and the legal line do not go inside the image. Do not stack cinematic, masterpiece, or 8k.",
      bestWith:
        "Midjourney on the web (https://www.midjourney.com), the Imagine bar on Create, or Discord. A subscription is required. Paste the prompt after you fill every blank. Parameters go at the end, with a space before the dashes and no punctuation inside the parameter: https://docs.midjourney.com/hc/en-us/articles/32859204029709-Parameter-List. On the web, the Image menu can also set aspect ratio: https://docs.midjourney.com/hc/en-us/articles/33390732264589-Creating-on-Web. --no asks for what you do not want to see. The shot method (subject, light, exclusion, one grid) is in midjourney-prompts-que-funcionan. If the name has to be readable inside the JPG, this page does not solve that: ideogram-vs-midjourney-tipografia.",
      prompt: `[subject: one product, material, color, and size if you know it], [shot and angle], [light: where it comes from and how soft it is], [background and surface], product still for a catalog listing --ar [listing format] --no [exclusions separated by spaces: hands lettering logos]`,
      example: {
        input: `Example shot. This is not a photo and not a generated still.

Subject: 50 ml amber glass bottle, matte black cap, blank label with no lettering.
Shot: three-quarter, camera at bottle height.
Light: soft window light from the left.
Background: raw linen cloth; behind it, out of focus.
Leave out: hands, lettering, logos, water droplets, other bottles.
Listing format: 4:5.`,
        output: `Example of the shape of the prompt and the shot. This is not an image generated in Midjourney.

Shot
- Subject: 50 ml amber glass bottle, matte black cap, blank label with no lettering.
- Shot: three-quarter, camera at bottle height.
- Light: soft window light from the left.
- Background: raw linen cloth; behind it, out of focus.
- Leave out: hands, lettering, logos, water droplets, other bottles.
- Format: 4:5.

Prompt to paste
50 ml amber glass bottle, matte black cap, blank label with no lettering, three-quarter shot at bottle height, soft window light from the left, raw linen cloth, background out of focus, product still for a catalog listing --ar 4:5 --no hands lettering logos droplets bottles

What stays out of this still
- The product name, the price, and the listing copy: they are set later, in design.
- A second light, a second angle, or a second product.`,
      },
      tweaks: [
        {
          title: "A listing backdrop, not a still life",
          body: "Change only the background: \"plain light grey sweep, no props, short shadow under the bottle\". Leave subject, shot, and light as they are. Do not change the listing --ar.",
        },
        {
          title: "The same piece, another light",
          body: "Keep subject, shot, background, and exclusions. Change only the light line, for example \"hard light from the right, a sharp shadow on the linen\". One variable per round, as in midjourney-prompts-que-funcionan.",
        },
        {
          title: "When the grid already holds the shot",
          body: "Pick the cell that keeps subject, light, and background. Then vary or upscale: that flow is in midjourney-variaciones-upscale. If the series needs the same look, midjourney-sref-estilo.",
        },
      ],
    },
  },
};
