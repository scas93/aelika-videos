Aelika Redes es la guía para el contenido de Instagram de Aelika: reels, posts, carruseles e historias. Parte del sistema de diseño de Aelika (la misma marca, voz, colores y letra) y agrega lo que una pieza de redes necesita: lienzos y zonas seguras, una escala de texto para leerse en un teléfono, cómo se ven las fotos y qué se le pide a Gemini, cómo se mueve todo en Remotion y cómo suena (voz, música y efectos). Es una guía viva: crece con los aprendizajes de cada pieza.

> **De dónde viene:** el sistema de diseño de Aelika (https://claude.ai/artifact/VaERcioyH13GQ9fLsmYeS6) manda en todo lo que esta guía no cambie. Las piezas se producen en el repo `aelika-videos` (skill `contenido-instagram`) y se piden desde el Estudio de contenido (https://claude.ai/artifact/UmUiggz1iawgkbN2utNkiy).

## Principios

1. **Se gana en 3 segundos.** Quien ve la pieza no la pidió. El primer cuadro ya tiene el gancho escrito: nada de entrar desde negro ni abrir con el logo.
2. **Un mensaje por pieza.** Si salen dos ideas, son dos piezas.
3. **Se entiende sin sonido.** Todo lo que dice la voz está en pantalla (subtítulos o texto grande).
4. **Negocios reales primero.** Fotos del usuario sobre fotos generadas; pantallas reales de Aelika (escenas de las demos) sobre ilustraciones.
5. **Se ve como Aelika, no como plantilla.** Tinta casi negra, un acento violeta por titular, el trío azul–violeta–rosa como relleno y mucho aire.

## Voz en redes

La voz es la de Aelika (habla de **tú**, español de México, frases cortas, beneficio primero, palabras del negocio) con tres ajustes para redes:

- **Ganchos que nombran el problema del dueño**, no la función: “¿Tu fila de las 8 am espanta clientes?” antes que “Pedidos anticipados por WhatsApp”.
- **Texto en pantalla de 8 palabras o menos** por cuadro o lámina. La narración puede decir más; la pantalla resume.
- **Cada paso se entiende solo**, sin leer el resto: “Recogen su café”, no “Pasan por él”.
- **Cifras de ejemplo, siempre como ejemplo.** “Imagina 40 pedidos antes de abrir” sí; “Nuestros clientes venden 30 % más” no, salvo que sea un dato real y comprobado.

Fórmulas de gancho que funcionan para Aelika:

| Fórmula | Ejemplo |
|---|---|
| Pregunta con el dolor | ¿Contestas WhatsApp mientras cobras? |
| Antes / ahora | Antes: 12 mensajes por pedido. Ahora: uno. |
| “Así se ve…” | Así se ve una cafetería sin fila. |
| El cliente habla | “¿Me lo apartas para las 6?” |
| Contraste de lugar | Tus clientes ya están en WhatsApp. Tu caja, no. |

**Caption:** la primera línea (máx. 125 caracteres) repite o completa el gancho; después 1–3 líneas con el beneficio; al final la llamada a la acción con verbo (“Escríbenos por WhatsApp”, “Pide una demo”). Hasta **5 hashtags**, específicos del giro (`#cafeteria #panaderia #emprendedoresmx`), siempre `#aelika`. **Emojis:** ninguno o uno al final; nunca como viñetas.

## Formatos y zonas seguras

> **Largo de un reel:** 20–25 s si es paso a paso (3–4 pasos y un argumento); 15 s solo para un mensaje suelto. Gancho + cierre no pasan del 30 %.

| Formato | Lienzo | Zona segura (sin texto ni botones) | Notas |
|---|---|---|---|
| Reel | 1080 × 1920 | arriba `seguro-reel-arriba` (250 px), abajo `seguro-reel-abajo` (420 px), derecha `seguro-reel-derecha` (120 px) | La portada se ve recortada a 3:4 en el perfil: título al centro. |
| Post | 1080 × 1350 | margen `margen-lienzo` (72 px) en los cuatro lados | En la cuadrícula del perfil se ve el centro a 3:4 (1080 × 1440 recortado): nada importante en los 45 px de arriba y abajo. |
| Carrusel | 1080 × 1350 por lámina | igual que el post | Lámina 1: gancho. Última: CTA. 3–10 láminas. |
| Historia | 1080 × 1920 | arriba `seguro-historia-arriba` (250 px), abajo `seguro-historia-abajo` (340 px) | 1–3 pantallas; la última con CTA (responder o enlace). |

Las zonas están dibujadas en los componentes **ReelFotograma** e **Historia** de esta guía.

## Tipografía

Todo en **Figtree**, como el logo. La escala está pensada para un lienzo de 1080 px de ancho que se ve en un teléfono a ~400 px: todo se reduce a un tercio, así que **nada va por debajo de 32 px** en el lienzo.

| Estilo | Tamaño / peso | Uso |
|---|---|---|
| `pieza-dato` | 220 / 700 | Un número grande como protagonista (“1 enlace”, “0 apps”). Máx. 4 caracteres. |
| `pieza-gancho` | 112 / 600 | El gancho del reel o de la lámina 1. 2–3 líneas. |
| `pieza-titular` | 84 / 600 | Titular de post y de láminas. |
| `pieza-titular-sm` | 64 / 600 | Titulares largos o segunda idea. |
| `pieza-subtitulo` | 54 / 700 | Subtítulos de la narración en reels e historias. |
| `pieza-cuerpo` | 40 / 400 | Texto de apoyo en láminas (máx. 20 palabras). |
| `pieza-cta` | 44 / 700 | Texto del botón de llamada a la acción. |
| `pieza-eyebrow` | 30 / 700, MAYÚSCULAS | Etiqueta arriba del titular (“SIN DESCARGAR NADA”). |

Titulares con interletrado cerrado y `text-wrap: balance`. **Una sola frase resaltada por titular** con `pieza-resaltado` (violeta sobre claro) o `pieza-resaltado-oscuro` (sobre tinta).

## Color

Las piezas no cambian con el tema claro u oscuro del teléfono: usan los tokens `pieza-*`, que son fijos.

- **Fondos:** `pieza-fondo-claro` (el gris de aelika.com) es el principal. `pieza-fondo-tinta` para piezas de contraste y el cierre. Para series (carruseles, tres posts seguidos) se alternan `pieza-fondo-azul`, `pieza-fondo-violeta` y `pieza-fondo-rosa`, en ese orden.
- **Texto:** `pieza-tinta` sobre fondos claros; `pieza-sobre-tinta` sobre tinta y sobre fotos con velo.
- **Trío de marca** (`pieza-azul`, `pieza-violeta`, `pieza-rosa`): rellenos, círculos, fondos de botón azul de pago y puntos. Nunca como color de texto.
- **Fotos con texto encima:** siempre con `pieza-velo` (degradado de tinta al 55 % desde el borde del texto) para llegar a 4.5:1. Nada de texto blanco directo sobre una foto clara.
- **Sin degradados de fondo**, como en la marca. Dos excepciones: los tres círculos del símbolo, grandes y al 8–12 % de opacidad, detrás de un mockup; y el **cierre**, con degradados radiales muy suaves de `pieza-fondo-azul`, `pieza-fondo-violeta` y `pieza-fondo-rosa` (un fondo blanco liso se siente plano al final de un reel).

## Composición

- **Retícula:** margen `margen-lienzo` (72 px) y separaciones de `paso-*`. El texto se alinea a la izquierda; centrado solo en el cierre y en ganchos de una línea.
- **Jerarquía en tres niveles máximo:** eyebrow → titular → cuerpo. Si hace falta un cuarto, la pieza dice demasiado.
- **El gancho es lo más grande de la pieza.** En un post o lámina 1 va como titular (`pieza-titular` o `pieza-gancho`), nunca como eyebrow chico; el mensaje va debajo en una línea de `pieza-cuerpo`.
- **Mockups:** el producto va dentro del marco de teléfono (PhoneFrame del sistema de Aelika, `radius-device`) con `shadow-device`. Ocupa 55–70 % del alto del lienzo y **casi siempre con zoom** (×1.3–1.6) a lo que importa en cada pantalla: a tamaño completo, la app se ve a ~7 pt en el teléfono de quien mira y no se lee.
- **Fotos:** a sangre (sin marco) o en un mosaico con `pieza-radio` (32 px). Nunca con bordes de color.

## Logo en redes

- **No abre** ningún reel ni historia. Va en el **cierre** (componente CierreMarca): logo principal centrado, a 360–420 px de ancho, sobre `pieza-fondo-claro` o `pieza-fondo-tinta` (versión oscura).
- **En todo post** va el logo: si alguien lo comparte fuera del perfil, se sabe de quién es. Logo horizontal chico (~190 px de ancho; blanco sobre foto con velo o tinta, a color sobre claro) **abajo a la derecha**, en la línea del CTA, que va a la izquierda. Si no hay CTA, el **sello** a 140 px en la esquina inferior izquierda. En carruseles, en la última lámina; nunca en la lámina 1 ni compitiendo con el CTA.
- **Foto de perfil:** `perfil-redes-claro-1080.png` (o la oscura) del grupo Logos.
- Las reglas de espacio libre, tamaños mínimos y versiones son las del sistema de Aelika.

## Las otras secciones

- **Fotografía y Gemini:** cómo se ven las fotos y la plantilla de prompt para generarlas o editarlas.
- **Movimiento:** cómo entran el texto y las fotos, transiciones y ritmo en Remotion (tokens `t-*` y `curva-*`).
- **Sonido:** voces de ElevenLabs por tipo de pieza, música, efectos y mezcla.
- **Plantillas de pieza:** la estructura de cada formato y la lista de revisión antes de publicar.

## Cómo se mejora esta guía

Cada pieza terminada deja aprendizajes en `src/videos/marketing/TIPO.md` (repo `aelika-videos`). Cuando un aprendizaje se repite o el usuario lo confirma, pasa aquí: a la sección que corresponda y, si es un valor, a los tokens. La fuente de esta guía también vive en el repo, en `guia-redes/`.
