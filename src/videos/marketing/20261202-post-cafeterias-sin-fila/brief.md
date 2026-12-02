# 20261202-post-cafeterias-sin-fila

Primera pieza de marketing de Aelika (post fijo de Instagram). Composición: `IgPostCafeteriasSinFila`
(`config.tsx`, escena `src/scenes/post-foto.tsx`). Exporta con `npm run render -- IgPostCafeteriasSinFila`
→ `out/marketing/20261202-post-cafeterias-sin-fila/20261202-post-cafeterias-sin-fila.png`.

## Estado

- **Lista, versión 2** (2026-12-02, tras la revisión con el usuario): PNG subido al estudio (asset
  `cd968956b29c2b2b8190c87da484ea34`, con el logo actual) y pedido en `estado: "lista"`. Cambios: el **gancho pasa a ser el titular** ("¿Tu fila de la
  mañana *espanta clientes*?"; antes iba chico en mayúsculas), **bajada** con el mensaje ("Con Aelika piden y pagan antes de llegar."),
  paso 3 **"Recogen su café"** (antes "Pasan por él", que no se entendía) y **logo actual de Aelika** (variante para fondo oscuro, `LogoAelika`) abajo a la derecha.
- **Foto:** `public/marketing/20261202-post-cafeterias-sin-fila/barra.png`, generada con Gemini (`gemini-2.5-flash-image`,
  4:5, 896×1152) con el prompt de abajo. De dos opciones se eligió la que tiene **pared lisa arriba** (el texto no
  compite con estantes) y gente esperando al fondo; la otra tenía estantes con bolsas detrás del titular y una sonrisa
  de banco de imágenes.

## Decisiones (sobre el pedido)

- **Diseño:** foto protagonista a sangre (pedido: "Foto protagonista") con velo de tinta arriba para el texto y otro abajo
  para el CTA, en vez de la plantilla PostTitular de foto en mosaico: la foto se aprovecha completa a 4:5.
- **Gancho en la imagen:** el gancho va como eyebrow ("¿Tu fila de la mañana espanta clientes?") para que se lea en
  el primer vistazo, y el texto principal como titular, con "antes de llegar" resaltado en violeta.
- **Paso a paso en una sola lámina:** tres pasos cortos numerados con el trío azul–violeta–rosa: Piden · Pagan · Pasan por él.
  Así se cuenta el paso a paso sin convertir el post en carrusel.
- **Texto de apoyo:** no va en la imagen porque repetía el mensaje principal; los pasos lo resumen y el caption lo explica.
- **CTA en la imagen:** píldora blanca con ícono de WhatsApp, "Escríbenos por WhatsApp".
- **Sin logo:** la guía lo deja opcional y nunca compitiendo con el CTA.
- **Caption:** igual al del pedido, con "Sin filas y sin descargar nada." y un quinto hashtag (`#emprendedoresmx`), sin emojis.
- **Prompt de Gemini** (plantilla de fotografia.md, con espacio libre arriba para el texto):

  > Fotografía realista de una barista entregando un café en vaso de papel sobre la barra de una cafetería pequeña en
  > México; en primer plano, un cliente de espaldas con el teléfono en la mano. Luz natural de ventana por la mañana.
  > Vertical, plano medio, cámara a la altura de los ojos. Espacio libre arriba para texto: el tercio superior es pared
  > lisa o fondo desenfocado sin objetos. Estilo documental, lente de 35 mm, poca profundidad de campo, colores cálidos
  > y neutros, ligeramente desaturado. Sin texto, sin letreros, sin logotipos, sin pantallas legibles.

  `NODE_USE_ENV_PROXY=1 node scripts/imagen.mjs "<prompt>" public/marketing/20261202-post-cafeterias-sin-fila/barra.png --aspect 4:5`

## Pedido original (Estudio de contenido)

> El pedido **no se había guardado** en el estudio (no existía `pedidos/20261202-post-cafeterias-sin-fila`): se creó desde
> la sesión con los campos del estudio.

```
# Pedido de contenido de Instagram · Aelika

Usa la skill `contenido-instagram` (ficha `src/videos/marketing/TIPO.md`) y la guía de diseño Aelika Redes (`guia-redes/project/`, https://claude.ai/artifact/2UiQVtvHVhiqWiZvK5nGdK). El guion es un punto de partida: mejóralo siguiendo la guía, sin cambiar el tema, el gancho elegido ni la llamada a la acción, y dime qué decidiste.

**Pieza:** `20261202-post-cafeterias-sin-fila` (pedido guardado en el estudio: `pedidos/20261202-post-cafeterias-sin-fila`)
**Categorías:** formato `post` · negocio `cafeterias` · tema `sin-fila`
**Formato:** post 4:5 1080×1350
**Para:** Cafeterías · **Cómo lo contamos:** Paso a paso
**Tema:** Pedir y pagar antes de llegar
**Mensaje principal:** Tus clientes piden y pagan antes de llegar: solo pasan por su pedido.
**Gancho:** ¿Tu fila de la mañana espanta clientes?
**CTA:** Escríbenos por WhatsApp
**Mostrar la app en teléfono:** no · **Mostrar lo que ve el negocio:** no

## Contenido sugeridas

| # | Texto principal | Texto de apoyo | Visual | Fuente |
|---|---|---|---|---|
| 1 | Tus clientes ya pagaron antes de llegar | Tus clientes piden y pagan antes de llegar: solo pasan por su pedido. | Foto protagonista | Gemini |

## Visuales

**Fotos subidas:** ninguna.

**Gemini** (si faltan fotos; plantilla de la guía): Barista entregando un café en vaso de papel sobre la barra, cliente con el teléfono en la mano de espaldas, en un negocio pequeño en México, luz natural, 4:5, espacio libre para texto. Sin texto, sin logotipos, sin pantallas legibles.

## Caption y hashtags

¿Tu fila de la mañana espanta clientes?
Con Aelika tus clientes piden y pagan desde WhatsApp antes de llegar, y solo pasan por su pedido.
Escríbenos por WhatsApp y te mostramos cómo funciona en tu negocio.

#cafeteria #cafemexicano #sinfila #aelika

## Entregables y guardado

- PNG por lámina a 1080×1350 + `caption.txt` en `out/marketing/20261202-post-cafeterias-sin-fila/`.
- Fuente en el repo: `src/videos/marketing/20261202-post-cafeterias-sin-fila/` con `brief.md` (este pedido completo) y su config. Id de composición en Remotion: `IgPostCafeteriasSinFila`.
- Al terminar, sube los archivos finales (MP4/PNG) al estudio (https://claude.ai/artifact/UmUiggz1iawgkbN2utNkiy) con `asset: true` y actualiza el documento `pedidos/20261202-post-cafeterias-sin-fila` con `ArtifactData`: `estado: "lista"`, `archivos: [{id, nombre, tipo}]` y `caption`. Mientras trabajas, ponlo en `estado: "en-produccion"`.
- Agrega a *Aprendizajes* de la ficha lo que salga de esta pieza.
```
