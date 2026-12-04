# Tipo: Marketing · contenido de Instagram de Aelika

## Para qué es

Contenido para la cuenta de Instagram **de Aelika**: **reels, posts, carruseles e historias**. A diferencia de las
demos comerciales (`../demos/TIPO.md`), lo ve gente que **no** pidió verlo: hay que ganarse su atención en segundos.

Los pedidos llegan casi siempre como un **prompt generado por el artefacto "Estudio de contenido"**
(https://claude.ai/artifact/UmUiggz1iawgkbN2utNkiy, código en `estudio/estudio-contenido.html`), con el formato de
`PEDIR-CONTENIDO.md`. La skill `contenido-instagram` explica cómo interpretarlo y producirlo.

**Marca y estilo:** la guía **Aelika Redes** (https://claude.ai/artifact/2UiQVtvHVhiqWiZvK5nGdK, fuente en
`guia-redes/project/`) manda en todo lo visual, el movimiento, la fotografía (prompts de Gemini) y el sonido (voces,
música, efectos). Está basada en el sistema de diseño de Aelika (https://claude.ai/artifact/VaERcioyH13GQ9fLsmYeS6),
que manda en lo que la guía no cambie. Cuando un aprendizaje de aquí se confirma, pasa a la guía (sección o token).

## Nombres, categorías y dónde se guardan

- **Nombre automático** (lo pone el estudio, nadie lo inventa): `AAAAMMDD-formato-negocio-argumento`, p. ej.
  `20261202-reel-cafeterias-sin-fila`; si ya existe ese día, `-2`, `-3`. Se usa igual en todos lados: carpeta del repo,
  `out/`, documento del estudio. El id de la composición de Remotion es `Ig` + el nombre en CamelCase sin la fecha
  (p. ej. `IgReelCafeteriasSinFila`), con sufijo si se repite.
- **Categorías:** formato (`reel`, `carrusel`, `post`, `historia`), negocio (`todos`, `cafeterias`, `panaderias`,
  `restaurantes`, `tiendas`, `gimnasios`, `salones`, `b2b`), argumentos de venta (1 a 3, en orden: `sin-fila`, `whatsapp`,
  `citas`, `clases`, `adelantado`, `cobros`, `conciliacion`, `erp`, `cobranza`, `sin-app`, `encargos`, `domicilio`, `panel`) y temporada opcional. El giro decide el
  **flujo** que se ve en la app (`pedir`, `clases`, `citas`, `mayoreo`; `encargos`, `domicilio` y `panel` los trae su argumento); el primer
  argumento da el gancho, el problema y el titular, y cada argumento tiene una `frase` que se dice en un paso del video y va en el
  caption. Viven en el estudio (`estudio/estudio-contenido.html`, constantes `GIROS`, `FLUJOS` y `ARGUMENTOS`): uno nuevo se
  agrega ahí. El nombre usa el primer argumento.
- **Dónde se guarda cada cosa:**
  - **Repo** (`src/videos/marketing/<nombre>/`): la fuente: `brief.md` con el pedido, config de Remotion, guion de
    narración. Con eso se regenera la pieza.
  - **Estudio** (colección `pedidos`, documento `<nombre>`): el estado (`pedido` → `en-produccion` → `por-revisar` →
    `aprobada` o `cambios` → `programada` → `publicada`; los últimos los marca el usuario), el caption y los **archivos finales** (MP4/PNG subidos como assets del estudio, campo
    `archivos: [{id, nombre, tipo}]`). Desde ahí el usuario los ve, los descarga y copia el caption para publicar.
  - **`out/`**: solo de trabajo; no se sube al repo (los MP4 pesan y se regeneran).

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
- **Marca de Aelika: la actual**, la del sistema de diseño (https://claude.ai/artifact/VaERcioyH13GQ9fLsmYeS6) y la guía Aelika
  Redes. Logo: `LogoAelika` de `src/marketing/marca.tsx` ("aelika" en minúsculas con los tres círculos; SVG en `public/marca/`);
  colores y letra: `P` y `T` de `src/marketing/lienzo.tsx`. **Nunca** `src/aelika/` (`AelikaLogo`, `Intro`, `Outro`): es la marca
  anterior, que solo siguen usando las demos. Las fotos del usuario mandan sobre las generadas.
- **Caption:** la primera línea (~125 caracteres) es el gancho; CTA claro; máximo 5 hashtags relevantes.
- **Audio** a -14 LUFS (lo hace `render`); voz por encima de la música (`music.volume` ≈ 0.15 con narración).
- **Entrega:** MP4 o PNG + `caption.txt` en `out/marketing/<pieza>/`, revisado con `check --sheet`.

## Bases para arrancar

- **Posts, carruseles e historias fijas:** son `PiezaConfig` (`src/core/pieza.ts`), registradas en `PIEZAS` de
  `src/videos/marketing/index.ts`: una composición con **un frame por lámina**, en la carpeta *Piezas* de Remotion Studio.
  `npm run render -- <Id>` saca un PNG por lámina en `out/marketing/<nombre>/`; `npm run check -- <Id> --sheet` revisa
  fotos, palabras por texto (máx. 8) y hace la hoja de láminas con el recorte 3:4 del perfil marcado en rojo.
  - Láminas con teléfono (carruseles, historias fijas, posts con la app): `src/scenes/laminas.tsx` (`LaminaGancho`,
    `LaminaTelefono`, `LaminaPuntos`, `LaminaCta`, `PostFotoTelefono`); base: `20261209-carrusel-panaderias-encargos`.
  - Base: `20261202-post-cafeterias-sin-fila` (post con foto a sangre, escena `src/scenes/post-foto.tsx`: el gancho como
    titular con frase resaltada, bajada, pasos numerados, píldora de CTA y logo). Copia su carpeta y cambia `config.tsx`.
  - Tokens y piezas sueltas de la guía (colores `P`, escala `T`, `Lienzo`, `FotoSangre`, `Velo`, `PildoraCta`) en
    `src/marketing/lienzo.tsx`; el logo actual (`LogoAelika`, variantes `claro`/`oscuro`/`blanco`, con entrada animada) en
    `src/marketing/marca.tsx`. Una composición nueva (carrusel, historia) va en `src/scenes/` y se documenta en `README.md`.
- **Reels (e historias en video):** son `ReelConfig` (`src/core/pieza.ts`), registrados en `REELS` de
  `src/videos/marketing/index.ts`, con la plantilla `src/marketing/reel.tsx`: **bloques** `foto` (gancho sobre foto, desde el
  primer cuadro), `telefono` (paso numerado + **cortes** `[desde, hasta)` de escenas de las demos, con su dedo) y `cierre`
  (logo, frase y CTA), más `voz`, `subtitulos` y `efectos` anclados a un bloque (`{bloque, at}` en segundos).
  Con `feed: true` se registra también `<Id>-4x5`, el mismo contenido acomodado al lienzo de feed.
  `npm run render -- <Id>` saca MP4 9:16, MP4 4:5 y portada en `out/marketing/<nombre>/`; `check --sheet` revisa voz,
  archivos y largo, y arma hojas con las zonas seguras en rojo.
  - Base: `20261202-reel-gimnasios-clases` (30 s: gancho 3 s con el teléfono asomándose · paso de WhatsApp con el menú del
    asistente · 4 pasos de 3.4–5 s con zoom · argumento en el último paso · cierre de 4.5 s con la frase de marca dicha ·
    base musical suave).

## Aprendizajes

- **2026-12-02 · Arranque:** se creó el Estudio de contenido, esta ficha y la guía Aelika Redes (basada en el sistema
  de diseño de Aelika). Decisiones por confirmar con el usuario: emojis en captions (ninguno o uno), elenco de voces
  por tipo de pieza y estilo de música (lo-fi house / pop acústico, 100–120 BPM).

- **2026-12-02 · 20261202-post-cafeterias-sin-fila (primera pieza):**
  - **Gemini necesita facturación:** con una llave del plan gratuito, *todos* los modelos de imagen responden
    `429 … limit: 0` (no es el límite diario: el plan gratuito no incluye imágenes). Antes de prometer una foto generada,
    prueba con una imagen chica; si da `limit: 0`, pide activar la facturación del proyecto en AI Studio o una foto real.
    Después de activarla, AI Studio dice **Paid** de inmediato pero la API siguió con la cuota *FreeTier* unos minutos:
    reintenta cada par de minutos antes de pensar que es otra llave.
  - **Genera 2 opciones de foto** y elige por el espacio para el texto (pared lisa donde va el titular) y por lo
    documental (gente esperando, sin sonrisa de banco de imágenes). `gemini-2.5-flash-image` a 4:5 entrega 896×1152;
    a sangre en 1080×1350 se ve bien con el velo.
  - **El pedido puede no estar en el estudio:** el prompt decía `pedidos/<nombre>` pero el documento no existía (se copió
    el prompt sin guardarlo). Si falta, créalo con `ArtifactData set` y los campos del estudio (`nombre, formato, giro,
    tema, argumentos, estilo, temporada, gancho, cta, caption, prompt, estado, archivos, creado, respuestas`).
  - **Post de una lámina:** el gancho va en la imagen como eyebrow y el texto principal como titular; el "paso a paso"
    cabe en una línea de 3 pasos numerados con el trío de marca. El texto de apoyo del pedido repetía el mensaje
    principal: no se puso en la imagen (el caption lo cuenta).
  - **Prompt de Gemini:** pedir "el tercio superior es pared lisa o fondo desenfocado sin objetos" para dejar sitio al
    texto sobre el velo.

- **2026-12-02 · 20261202-reel-gimnasios-clases (primer reel):**
  - **No uses la plantilla de las demos para reels:** abre con el logo de Aelika (la guía lo prohíbe) y su flujo dura >60 s.
    La plantilla de reel muestra **cortes** de las escenas: de los 35 s de `classesStorefront` bastan 9 s
    (120–255 día y clases · 338–378 toca la clase · 785–880 Apple Pay → Listo).
  - **Los tiempos los manda la voz:** genera la narración primero, mide cada frase y ajusta los bloques. Ana María a 1.0:
    ~2.8 palabras/s. El cierre necesita 3 s para que el logo esté armado cuando suena el CTA (la animación del logo se adelanta 20 cuadros).
  - **Subtítulos en 9:16:** con el borde inferior en y = 1490 (límite de la zona segura de 420) tapan solo la barra de URL del teléfono;
    en 1440 tapaban los botones de pago. Teléfono de 990 px de alto (52 %) arriba en y = 380.
  - **Gemini mete logotipos de marca** (tenis deportivos). Revisa a tamaño completo y quítalos con `--ref` y "solo cambia X";
    funcionó a la primera y conserva caras, ropa y luz.
  - **Fotos para reels:** pedir "la mitad superior es pared lisa o ventana desenfocada; las personas en la mitad inferior" deja
    sitio al gancho de 3 líneas.
  - **4:5 nativo** en vez de estirar el vertical: misma config, otro `Layout` (márgenes del feed).
  - Subtítulos sin la palabra en curso resaltada (la guía lo pide): falta la duración por palabra; pendiente para otra pieza.

- **2026-12-02 · Revisión de las dos primeras piezas con el usuario (v2 de ambas):**
  - **El gancho es lo más grande de la pieza:** en un post va como titular, nunca como eyebrow chico.
  - **Cada paso se entiende sin contexto:** "Pasan por él" no decía qué; mejor "Recogen su café".
  - **El logo de Aelika va en todo post** (chico, blanco, sin competir con el CTA): si lo comparten fuera del perfil, se sabe de quién es.
  - **App legible en el celular:** con el teléfono al 52 % del alto, la app se ve a ~7 pt. Usa `zoom` en cada corte (1.3–1.6).
  - **Producto antes de 3 s:** con `asoma` el teléfono sale en el gancho y sube en el corte.
  - **Evita las hojas con fondo gris** (Apple Pay): corta del toque a "Listo" y a la confirmación.
  - **Sin silencios de más de 1 s:** recorta los cortes a la voz y pon una base musical suave aunque se piense publicar con
    audio en tendencia (en Instagram se baja el sonido original).
  - **Cierre de 2.5 s con degradados del trío** y el logo armado desde el primer cuadro; el fondo blanco se sentía plano.
  - **El estudio ya no tiene "Solo copiar":** todo prompt queda guardado como pedido.
  - **Logo viejo (corregido el mismo día, lo notó el usuario):** las piezas usaban `AelikaLogo` de `src/aelika/` (el de las demos,
    "Aelika" con mayúscula y el símbolo anterior). Ahora `LogoAelika` (`src/marketing/marca.tsx`), copiado del grupo Logos del
    sistema de diseño. Antes de usar cualquier pieza de marca, compárala con el sistema de diseño actual.
  - **Pasados a la guía Aelika Redes** (versión 3, confirmados por el usuario): gancho como titular, pasos que se
    entienden solos, logo en todo post, zoom y asomo del teléfono, sin silencios, del toque al resultado, cierre con degradados,
    base musical aunque haya audio en tendencia, prompts de Gemini con espacio concreto, 2 opciones y quitar logotipos.

- **2026-12-02 · 20261202-reel-gimnasios-clases v3 (feedback del usuario: "muy rápido, termina abrupto"):**
  - **Un reel paso a paso dura 20–25 s**, con 3–4 pasos y un argumento ("Tú no contestas ni un mensaje"). 15 s solo para
    un mensaje suelto. **Gancho + cierre ≤ 30 %** del video: en la v2 eran 5.5 de 13 s y se sentía todo intro y outro.
  - **El cierre no corta en seco:** la voz dice la frase de marca y el CTA ("Aelika, el mostrador digital de tu negocio.
    Pide una demo.") y queda ~0.5 s de aire con la música bajando: 4–4.5 s, no 2.5.
  - **Si el gancho promete un tiempo** ("en 20 segundos"), que el flujo en pantalla dure eso o menos.
  - Pantallas útiles de `classesStorefront` además del horario y el pago: `identify` 508–643 (nombre, WhatsApp y código) y
    `done` 900–1050 ("¡Lugar apartado!" con la notificación de WhatsApp arriba).
  - El estudio ya arma el guion así (cierre de 4 s con la frase de marca; 15 s marcado como "solo un mensaje").

- **2026-12-03 · reel gimnasios-clases v4 (WhatsApp):**
  - **El flujo de Aelika empieza en WhatsApp:** el cliente saluda, el asistente contesta con un menú (agendar / ver mis
    reservas o citas / preguntas frecuentes) y de ahí sale el enlace. Si el reel enseña cómo se reserva o se pide, ese paso va
    primero; sin él el usuario siente que falta lo principal.
  - En reels se usa `whatsappChat` (`src/scenes/whatsapp.tsx`) como escena de un bloque `telefono`: turnos con `menu` +
    `tapMenu`, luego `card` con `tap`; corte desde el frame ~36 (con `asoma`, para que no se vea la pantalla vacía) y zoom
    {1.45, 0.66} sobre la burbuja del menú. Narración ≤ 6 s para ese paso.
  - Con WhatsApp + 4 pasos el reel llega a 30 s: es el tope. Si hace falta aire, se juntan "Apartan" y "Pagan" en un paso.
  - El estudio ya pone el paso de WhatsApp primero en los temas `clases` y `citas`, y el largo por omisión es 25 s.

- **2026-12-03 · Estudio con argumentos de venta** (pedido del usuario): el orden de las preguntas es qué hacemos · giro ·
  argumentos de venta (1–3) · cómo lo contamos · gancho · CTA · preguntas rápidas · fotos. Antes un solo "tema" mezclaba el
  flujo y el argumento; ahora el giro pone el flujo y los argumentos ponen lo que se dice (como "Tú no contestas ni un
  mensaje"). Los pedidos guardan `argumentos: [...]` y `tema` = el primero (los pedidos viejos siguen filtrando).

- **2026-12-03 · Diseños que rotan** (pedido del usuario: "que no sean todos iguales"): `src/marketing/look.ts` define el
  `look` de una pieza (acento, fondo, gancho, paso, subtítulos y cierre, todo con tokens de la marca). El estudio sortea uno
  por pedido, lo más distinto posible a las 4 piezas recientes y nunca con el mismo acento ni fondo que la última; se
  guarda en el pedido (`look`) y va en el prompt. Sin `look`, la pieza usa el diseño base (violeta, claro, gancho arriba).
  Probado con el reel de gimnasios en dos looks (rosa oscuro con tarjeta y píldora; azul de color con número grande).
- **2026-12-03 · 20261203-post-b2b-conciliacion (primer post con argumentos de venta):**
  - **Problema → solución en un post:** el problema va en el eyebrow ("Sin cruzar depósitos a mano") y el gancho, que es la
    solución, de titular. El argumento 1 va en la bajada; el 2 y el 3, como **palomitas** (`puntos` de `PostFoto`), no
    numerados: los argumentos no son pasos.
  - **Las frases de los argumentos se repiten en el caption** pero hay que unirlas: pegadas tal cual empiezan dos oraciones
    con "Y". En B2B se dice "catálogo", no "menú" (convendría que el estudio lo cambie por giro).
  - **Foto B2B:** pedir "una tabla con hojas en la mano" da el problema (papeles, conciliar a mano) sin texto legible; pedir
    "sin etiquetas legibles en las cajas" funcionó.

- **2026-12-03 · 20261203-post-b2b-conciliacion-2 (variante con gancho en pregunta):**
  - **Gancho en pregunta = el problema:** va de titular sin eyebrow; la bajada da la solución ("Con Aelika, …") y, como no hay
    eyebrow, caben los **tres** argumentos como palomitas sin que el texto baje a la persona de la foto.
  - **Una variante pide otra foto:** sacada del gancho ("cierras el día" → tarde, escritorio con pilas de notas y
    calculadora). Pilas de papeles = el problema de un vistazo, sin texto legible.

- **2026-12-03 · Flujo de mayoreo** (pedido del usuario): B2B ya no usa el flujo de cafetería. Pasos: WhatsApp con menú
  (hacer un pedido, mis pedidos, estado de cuenta) → **entran con su número y un código que les llega por WhatsApp** (sin
  contraseñas; la escena `identify` de las demos sirve de base) → piden de tu **catálogo con sus precios** → pagan con tarjeta
  o **lo cargan a su crédito**. Se dice "catálogo", nunca "menú". Los argumentos se reparten uno por paso, el principal primero
  y nunca en los pasos de WhatsApp o login (ya son largos); si no cabe, va solo en el caption.

- **2026-12-03 · Campañas semanales** (pedido del usuario: "una sola narrativa y que de ahí salgan todas las piezas"):
  el estudio tiene la pestaña **Campaña de la semana**: narrativa, 1–2 giros, 1–3 argumentos, mezcla (p. ej. 2 reels,
  1 carrusel, 1 post, 2 historias), CTA y semana. Arma el calendario (feed lun/mié/vie/dom 19:00, historias mar/jue 12:00),
  con un papel por pieza (Atraer, Explicar, Convencer, Cerrar, Conversar, Mostrar), un argumento principal distinto por
  pieza, ganchos sin repetir y el mismo acento en toda la serie. Guarda `campanas/<id>` y un pedido por pieza (con
  `campana`, `fecha`, `hora`, `papel`). **Publicación semiautomática con revisión obligatoria:** la sesión deja cada pieza
  en `por-revisar`; el usuario aprueba o pide cambios en la vista **Semana**, programa las aprobadas en Meta Business
  Suite y las marca `programada` y luego `publicada`. Historias: `encuesta` (pregunta + sticker de encuesta) o `demo`
  (pantalla del flujo + "Responde DEMO"); los stickers se ponen al programar.

- **2026-12-04 · Campaña c20261207-pedidos-de-rosca-de-reyes (primera campaña completa, 7 piezas en una sesión):**
  - **Un negocio de ejemplo para toda la serie:** las escenas de la app viven una vez en `c20261207-rosca/escenas.tsx`
    (panadería ficticia *La Espiga*, chat del asistente, encargo para el 6 de enero, pago) y las 7 piezas las importan. Ahorra
    tiempo y hace que la semana se lea como serie; cada pieza cambia la foto de Gemini, el gancho y el corte.
  - **Flujo `encargos` sin mostrar al negocio:** `pickupStorefront` en modo solicitud (sin cobro) + `pickupPay` sin `proposal`
    (va directo al pago). Cuadros útiles: chat 36–200 (menú y enlace) · storefront 24–120 (roscas al carrito) y 432–500 (día y
    hora) · enviado ~780 · pago 4–66 y 150–284 (pagado → confirmado). `pickupStorefront` ya acepta `month` (antes decía "nov" fijo).
  - **Láminas con la app:** `TelefonoFijo` congela una escena de las demos en un cuadro (`Freeze`); se ve grande y recortado
    (`recorte`, `desde` para enseñar la parte de abajo del chat). Las composiciones de piezas duran 3000 cuadros: con 1 cuadro por
    lámina, la escena congelada en el cuadro 520 salía vacía (Remotion no pinta cuadros más allá del largo).
  - **Encuesta = historia fija** (PNG con ~520 px libres para el sticker); **"Responde DEMO" = historia en video** con la plantilla
    de reel (14 s, su zona segura cubre la de historia). Una pista de música y los efectos sirvieron para ambos videos.
  - **Gemini con temporada:** pedir "roscas de reyes" en vitrinas, racks y cajas kraft "sin marcas" funcionó a la primera en las
    13 imágenes (6 de producto a 1:1 para el storefront y 7 tomas); las libretas salen con letra borrosa si se pide "ilegible".
  - **Para el estudio:** los ganchos de la campaña no se adaptan a la narrativa ("un pastel para el sábado", "un lugar apartado"
    en una campaña de roscas). Se dejaron tal cual (regla del pedido) y la narrativa entró por la bajada, el caption y la foto;
    convendría que el estudio proponga ganchos de la temporada. También: el pedido de reel pedía 25 s, pero con el paso de
    WhatsApp y el bloque del problema el reel queda en ~29 s; el de "post con foto" pedía mockup de teléfono a la vez.

(Agrega aquí, con fecha y nombre de la pieza, lo que aprendas en cada pieza de Instagram:
qué funcionó, qué pidió cambiar el usuario, prompts de Gemini o de música que salieron bien.)
