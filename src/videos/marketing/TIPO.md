# Tipo: Marketing · contenido de Instagram de Aelika

## Para qué es

Contenido para la cuenta de Instagram **de Aelika**: **reels, posts, carruseles e historias**. A diferencia de las
demos comerciales (`../demos/TIPO.md`), lo ve gente que **no** pidió verlo: hay que ganarse su atención en segundos.

Los pedidos llegan casi siempre como un **prompt generado por el artefacto "Estudio de contenido"**
(https://claude.ai/artifact/UmUiggz1iawgkbN2utNkiy, código en `estudio/estudio-contenido.html`), con el formato de
`PEDIR-CONTENIDO.md`. La skill `contenido-instagram` explica cómo interpretarlo y producirlo.

**Marca:** la fuente es el sistema de diseño de Aelika (https://claude.ai/artifact/VaERcioyH13GQ9fLsmYeS6):
Figtree, tinta `#0B0B14`, trío azul `#2F6BFF` / violeta `#7B4DFF` / rosa `#FF6FAE`, voz de "tú" en español de México,
sin degradados de fondo. **Decisión (2026-12-02):** por ahora el contenido de redes usa este sistema de diseño;
con las primeras piezas se irá armando una **guía propia para redes** (titulares grandes, fondos, uso de fotos,
subtítulos, portadas). Anota en Aelika lo que funcione y, cuando haya suficiente, conviértelo en esa guía.
El logo animado de los videos (`src/aelika/Aelika.tsx`) usa otro degradado (azul-turquesa-verde): para redes manda
el sistema de diseño.

## Onboarding: qué preguntar (solo si el prompt no lo trae)

1. **Formato:** reel · post · carrusel · historia.
2. **Objetivo:** alcance, mensajes por WhatsApp, demos agendadas, registro.
3. **Audiencia:** giro y tipo de negocio al que le habla (cafeterías, gimnasios, estéticas…).
4. **Mensaje principal:** un solo beneficio por pieza.
5. **Gancho:** la frase o imagen de los primeros 2–3 segundos (o la primera lámina).
6. **Llamada a la acción:** escribir por WhatsApp, agendar demo, visitar aelika.com.
7. **Visuales:** fotos que sube el usuario, escenas de las demos, imágenes de Gemini.
8. **Audio (reels e historias con video):** voz, música, efectos.

## Capacidades (qué tenemos para producir)

| Necesidad | Cómo | Notas |
|---|---|---|
| **Textos** (gancho, guion, caption, hashtags) | Claude, en el artefacto o en la sesión | Español de México, tono de Aelika: cercano, claro, sin tecnicismos. |
| **Fotos del usuario** | Las sube al artefacto (colección `fotos` de su base de datos, con descripción); el prompt trae su `id` de asset y la URL del artefacto | Descárgalas con la herramienta Artifact (`action: read`, `url`, `path: <id>`) a `public/marketing/<pieza>/`. Son **la fuente preferida**: reales. |
| **Imágenes generadas** | `node scripts/imagen.mjs` (Gemini) | Estilo del sistema de diseño: negocios mexicanos reales y pequeños, luz natural, tonos cálidos y neutros, sin logotipos ni texto. Para fondos, ambientes, ilustraciones o editar una foto subida (`--ref`). **Nunca** para inventar la app de Aelika ni texto dentro de la imagen: el texto lo pone Remotion. Necesita la llave de Gemini en el entorno (ver abajo). |
| **Escenas de la app** | Escenas de Remotion de las demos (`src/scenes/`): chat de WhatsApp, storefront de pedidos/citas/clases, iPhone, iPad, logo y outro de Aelika | Muestran el producto sin grabar. Para la app real, `grabacion/` (solo staging). |
| **Narración** | `node scripts/narrate.mjs` (ElevenLabs) | Plan Starter: 30 000 caracteres/mes. Voces en español de México (ver tabla). Eric y Sarah son voces en inglés que también leen español. |
| **Música** | 1) `public/musica/` (no se sube al repo) · 2) `node scripts/musica.mjs` (ElevenLabs Music) · 3) Pixabay Music (descarga manual, licencia libre para redes) | Para **audio en tendencia** de Instagram: exporta sin música (`music` vacío) y el usuario la agrega en la app de Instagram al publicar. |
| **Efectos de sonido** | `node scripts/musica.mjs --sfx` (ElevenLabs) | Whoosh, notificación de WhatsApp, "ding" de pago… cortos (0.5–3 s). |
| **Render** | `npm run render -- <Id> --formats 9x16,4x5` (video) · `node scripts/stills.mjs <Id> <carpeta> <frame…> --scale 1` (PNG) | `render` normaliza a -14 LUFS. Posts, carruseles e historias fijas salen como PNG. |
| **Revisión** | `npm run check -- <Id> --sheet` | Obligatorio antes de entregar. |

### Voces de ElevenLabs en la cuenta (español de México)

| Voz | voiceId | Uso sugerido |
|---|---|---|
| Ana María (mujer, calmada, profesional) | `m7yTemJqdIqrcNleANfX` | Explicativos, tono confiable |
| Angélica (mujer, locutora comercial) | `twZzvyYIl5ntDHC1Vatv` | Anuncios, promos |
| Diana Sánchez (mujer) | `FIhWHKTvfI9sX1beLEJ8` | General |
| David C (hombre, storytelling viral) | `qRUgOhnxGASxirG4fKjv` | Reels con gancho, historias |
| Carlos Corella (hombre, grave y fuerte) | `LnGOA2SxH2fX1e1iNzEp` | Anuncios con energía |
| Abel Quiñonez (hombre) | `z365btkMkbqu8wJGFTrh` | General |
| Enrique Mondragón (hombre) | `iDEmt5MnqUotdwCIVplo` | General |
| Antonio (hombre, latino conversacional) | `htFfPSZGJwjBv1CL0aMD` | Conversacional |
| Eric / Sarah (las de las demos) | `cjVigY5qzO86Huf0OWal` / `EXAVITQu4vr4xnSDxMaL` | Continuidad con las demos |

La lista puede cambiar: `curl -s https://api.elevenlabs.io/v1/voices` la da actualizada.

### Llave de Gemini

Gemini requiere una **network secret** en el entorno de la nube: host `generativelanguage.googleapis.com`,
encabezado `x-goog-api-key`. La agrega el usuario en la configuración del entorno (menú del entorno en la barra
de la sesión → Edit → Network secrets). Sin ella, `imagen.mjs` responde 403: usa fotos subidas o escenas de Remotion.

## Medidas y zonas seguras de Instagram

| Formato | Tamaño | Duración / láminas | Zona segura |
|---|---|---|---|
| **Reel** | 1080×1920 (9:16) | 15–30 s (el gancho en 0–3 s) | Sin texto en los 250 px de arriba ni en los 420 px de abajo, ni en los 120 px de la derecha (botones). La portada se ve recortada a 3:4 en el perfil: lo importante, al centro. |
| **Post** | 1080×1350 (4:5) | 1 imagen | En la cuadrícula del perfil se ve el centro a 3:4: el título no debe tocar los bordes de arriba y abajo. |
| **Carrusel** | 1080×1350 (4:5) | 3–10 láminas (máx. 20) | La primera lámina es el gancho; la última, el CTA. Mismo estilo en todas. |
| **Historia** | 1080×1920 (9:16) | fija o 5–15 s por pantalla | Sin texto en los 250 px de arriba ni en los 340 px de abajo (barra de respuesta). |

## Reglas de calidad

- **Gancho en los primeros 3 s** (o en la primera lámina); el logo **no** abre el reel (va al final o muy breve).
- **Un solo mensaje** por pieza. Si salen dos, son dos piezas.
- **Subtítulos que repiten la voz** palabra por palabra (la mayoría lo ve sin sonido).
- **Texto grande y corto:** máximo ~8 palabras por pantalla en reels; títulos ≥ 64 px en posts.
- **Fidelidad al producto:** solo funciones que Aelika tiene, con la apariencia de la app real.
- **Marca de Aelika:** logo, paleta y tipografía de `src/aelika/`. Las fotos del usuario mandan sobre las generadas.
- **Caption:** la primera línea (~125 caracteres) es el gancho; CTA claro; máximo 5 hashtags relevantes.
- **Audio** a -14 LUFS (lo hace `render`); voz por encima de la música (`music.volume` ≈ 0.15 con narración).
- **Entrega:** MP4 o PNG + `caption.txt` en `out/marketing/<pieza>/`, revisado con `check --sheet`.

## Cómo arrancar este tipo (primer pedido)

Aún no hay base de Remotion para este tipo. Con el primer pedido:
1. Crea `src/videos/marketing/index.ts` con `export const MARKETING: VideoConfig[] = [...]` y agrégalo a
   `VIDEO_GROUPS` en `src/videos/index.ts`.
2. Arma la primera pieza reutilizando escenas de las demos y los componentes de `src/aelika/`. Si hace falta una
   composición nueva (post/carrusel fijo, reel con texto grande), créala en `src/scenes/` y documéntala en `README.md`.
3. Después, `npm run new -- <base> <carpeta> <Id> --tipo marketing` ya copia desde esa pieza.

## Aprendizajes

- **2026-12-02 · Arranque:** se creó el Estudio de contenido y esta ficha. Marca: sistema de diseño de Aelika
  mientras se arma la guía propia de redes.

(Agrega aquí, con fecha y nombre de la pieza, lo que aprendas en cada pieza de Instagram:
qué funcionó, qué pidió cambiar el usuario, prompts de Gemini o de música que salieron bien.)
