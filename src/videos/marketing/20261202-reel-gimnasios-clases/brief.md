# 20261202-reel-gimnasios-clases

Primer reel de marketing de Aelika (25 s, 9:16 + 4:5 nativo para el feed). Composiciones: `IgReelGimnasiosClases` y
`IgReelGimnasiosClases-4x5` (`config.tsx`, plantilla `src/marketing/reel.tsx`). Exporta con
`npm run render -- IgReelGimnasiosClases` → `out/marketing/20261202-reel-gimnasios-clases/` (MP4 9:16, MP4 4:5 y portada PNG).

## Estado

- **Lista, versión 3** (2026-12-02): el usuario sintió la v2 (13 s) muy rápida y con final abrupto: "el intro y el outro ya son
  casi medio video". Ahora 25 s con **4 pasos** (Eligen su clase · Apartan su lugar · Pagan ahí mismo · Les llega su
  confirmación), un **argumento** ("Tú no contestas ni un mensaje") y un **cierre de 4.5 s** donde la voz dice "Aelika, el
  mostrador digital de tu negocio. Pide una demo." Gancho + cierre = 30 % del video (antes 42 %). La reserva en pantalla dura
  ~17.5 s: cumple el "en 20 segundos" del gancho. Subtítulos en bloques de ≤ 6 palabras. Música nueva de 26 s (mismo prompt),
  efecto de notificación al llegar la confirmación. Subido al estudio: `9344ff99…` 9:16, `705c6eaa…` 4:5.
- **Versión 4** (2026-12-03, feedback: "le falta la parte de WhatsApp donde saluda al chatbot"): nuevo **paso 1 "Te escriben
  por WhatsApp"** con la escena `whatsappChat`: el alumno escribe "Hola", el asistente de Fuerza Gym contesta con el menú
  (Agendar una clase · Ver mis reservas · Preguntas frecuentes), toca "Agendar una clase" y llega la tarjeta con el enlace
  "Reservar mi clase". Luego los 4 pasos de antes (horario, apartar, pagar, confirmación). 29.8 s (tope de 30), 5 pasos,
  narración nueva (7 frases) y música de 31 s. El flujo completo en pantalla dura ~22.5 s: un poco más que el "20 segundos" del
  gancho (solo la reserva en la app son ~17 s). Subido al estudio: `6eec6b7d…` 9:16, `8937cda8…` 4:5; portada `8cdd98c8…` igual.
- **Versión 2** (2026-12-02, tras la revisión con el usuario): subida al estudio (`b2ebc0d6…` 9:16, `2e17ccfe…` 4:5, con el logo actual en el cierre,
  `8cdd98c8…` portada) y pedido en `estado: "lista"`.
- **Cambios de la v2** (feedback aprobado por el usuario):
  - **Zoom** en cada corte del teléfono (1.3–1.5): a tamaño completo la app se leía a ~7 pt en un celular.
  - **El teléfono se asoma en el gancho** (1.6 s, con la portada de Fuerza Gym) y sube en el corte: el producto aparece antes de 3 s.
  - **Paso 2 sin el fondo gris** de la hoja de Apple Pay: toca la clase → toca "Pagar con Apple Pay" → Listo → "¡Lugar apartado!".
  - **Sin silencios:** cortes más cortos (15 → 13.2 s) y **base musical** de ElevenLabs a 0.15 (`musica.mp3`, prompt abajo).
    Si al publicar se pone audio en tendencia, baja el sonido original en Instagram.
  - **Cierre de 2.5 s** (`t-cierre`) con degradados suaves del trío y el logo ya armado al empezar.
  - **Subtítulos con la palabra que se dice resaltada** (`#8FB0FF`).
- Música: "Instrumental lo-fi house, 112 BPM, warm and light, soft electric piano chords, gentle plucked bass, crisp but soft
  drums, optimistic morning mood, steady energy from the first second, no build-up, no vocals, clean ending" (14 s).

## Decisiones (sobre el guion del pedido)

| # | Tiempo | Pantalla | Voz (Ana María, 1.0) | Visual |
|---|---|---|---|---|
| 1 | 0–3 s | **Así se reserva una clase *en 20 segundos*** (pieza-gancho, desde el primer cuadro) | Así se reserva una clase en veinte segundos. | Foto de Gemini a sangre con velo, Ken Burns 1 → 1.08 |
| 2 | 3–7.5 s | Paso **1 · Ven el horario** + subtítulo | Tus alumnos ven el horario de la semana… | Storefront de clases de Fuerza Gym: elige el día y aparecen las clases con sus lugares |
| 3 | 7.5–12 s | Paso **2 · Reservan y pagan** + subtítulo | …reservan su lugar y pagan ahí mismo. | Corte: toca la clase → corte: Apple Pay → "Listo" (ding) |
| 4 | 12–15 s | Logo + **El mostrador digital *de tu negocio*** + píldora **Pide una demo** | Pide una demo. | Cierre de marca (guía: CierreMarca) |

- **Tiempos:** se ajustaron a la voz real (3 / 4.5 / 4.5 / 3 s) en vez de 3 / 5 / 4.5 / 2.5: el cierre necesita `t-cierre` (2.5 s) más el CTA dicho.
- **Teléfono con cortes secos** de la escena `classesStorefront` (frames 120–255, 338–378 y 785–880): el flujo completo dura 35 s;
  en el reel se muestra lo esencial y el corte es el que pide la guía (Movimiento: "corte seco").
- **Pasos numerados** arriba del teléfono con el trío de marca, igual que el post de cafeterías (serie consistente).
- **Subtítulos** solo en los pasos: el gancho y el CTA ya están escritos en grande en pantalla con las mismas palabras.
- **Efectos (2):** whoosh suave al entrar el teléfono y "ding" al confirmarse el pago. Sin notificación: no hay pedido que llegue.
- **Logo:** solo en el cierre, nunca al abrir. Marca de ejemplo en el teléfono: Fuerza Gym (ficticia, de la demo genérica).
- **Foto:** de dos opciones, la de la mitad de arriba libre (pared y ventana) para el gancho. Los tenis traían un logotipo de marca
  y se quitó editando la foto con Gemini (`--ref`, "solo cambia los tenis: negros lisos, sin logotipo").
- **4:5 nativo:** misma config acomodada al lienzo de feed (márgenes de 72 + recorte del perfil), en vez de poner el video vertical
  sobre un fondo estirado.
- **Caption:** igual al del pedido.

### Prompt de Gemini (foto)

> Fotografía realista de una instructora ajustando la postura de una alumna en un estudio de fitness pequeño en México con piso
> de madera, luz natural de ventana por la mañana. Vertical 9:16, plano medio, cámara a la altura de los ojos. Espacio libre
> arriba para texto: la mitad superior es pared lisa clara o ventana desenfocada, sin objetos. Las personas en la mitad inferior.
> Estilo documental, lente de 35 mm, poca profundidad de campo, colores cálidos y neutros, ligeramente desaturado. Sin texto,
> sin letreros, sin logotipos, sin pantallas, sin espejos con reflejos de texto.

### Efectos (ElevenLabs, `musica.mjs --sfx`, 0.5 s)

- `whoosh.mp3`: "Soft whoosh, subtle, airy" · `ding.mp3`: "Gentle success ding, bright and short"

## Pedido original (Estudio de contenido)

```
# Pedido de contenido de Instagram · Aelika

Usa la skill `contenido-instagram` (ficha `src/videos/marketing/TIPO.md`) y la guía de diseño Aelika Redes (`guia-redes/project/`, https://claude.ai/artifact/2UiQVtvHVhiqWiZvK5nGdK). El guion es un punto de partida: mejóralo siguiendo la guía, sin cambiar el tema, el gancho elegido ni la llamada a la acción, y dime qué decidiste.

**Pieza:** `20261202-reel-gimnasios-clases` (pedido guardado en el estudio: `pedidos/20261202-reel-gimnasios-clases`)
**Categorías:** formato `reel` · negocio `gimnasios` · tema `clases`
**Formato:** reel 9:16 1080×1920, 15 s + versión 4:5 para el feed
**Para:** Gimnasios y estudios · **Cómo lo contamos:** Paso a paso
**Tema:** Clases y cupos
**Mensaje principal:** Tus alumnos reservan su lugar en la clase y pagan desde el teléfono.
**Gancho:** Así se reserva una clase en 20 segundos.
**CTA:** Pide una demo
**Mostrar la app en teléfono:** sí · **Mostrar lo que ve el negocio:** no

## Guion sugerido

| # | Tiempo | Texto en pantalla | Narración | Visual | Fuente |
|---|---|---|---|---|---|
| 1 | 0–3 s | Así se reserva una clase en 20 segundos. | Así se reserva una clase en 20 segundos. | Foto del negocio | Gemini |
| 2 | 3–8 s | Ven el horario | Tus alumnos ven el horario de la semana. | Storefront de clases | Escena de la app |
| 3 | 8–12.5 s | Reservan y pagan | Reservan su lugar y pagan ahí mismo. | Pago con Apple Pay o tarjeta | Escena de la app |
| 4 | 12.5–15 s | Pide una demo | Pide una demo. | Cierre de Aelika: logo, frase de marca y CTA | Escena de la app |

## Visuales

**Fotos subidas:** ninguna.

**Gemini** (si faltan fotos; plantilla de la guía): Instructora ajustando la postura de una alumna en un estudio pequeño con piso de madera, en un negocio pequeño en México, luz natural, 9:16, espacio libre para texto. Sin texto, sin logotipos, sin pantallas legibles.

**Escenas de la app (de las demos):** Storefront de clases · Pago con Apple Pay o tarjeta · Cierre de Aelika: logo, frase de marca y CTA

## Audio

- **Voz:** Ana María (`m7yTemJqdIqrcNleANfX`), según el elenco de la guía
- **Música:** Audio en tendencia (al publicar) (exporta sin música)
- **Efectos:** los de la guía que correspondan (notificación al llegar el pedido, "ding" al pagar), máximo 3–4.

## Caption y hashtags

Así se reserva una clase en 20 segundos.
Con Aelika tus alumnos ven el horario, reservan su lugar y pagan desde el teléfono. Tú solo das la clase.
Pide tu demo: el enlace está en nuestro perfil.

#gimnasio #fitnessmexico #reservas #aelika

## Entregables y guardado

- MP4 9:16 y 4:5 + portada PNG + `caption.txt` en `out/marketing/20261202-reel-gimnasios-clases/`.
- Fuente en el repo: `src/videos/marketing/20261202-reel-gimnasios-clases/` con `brief.md` (este pedido completo) y su config. Id de composición en Remotion: `IgReelGimnasiosClases`.
- Al terminar, sube los archivos finales (MP4/PNG) al estudio (https://claude.ai/artifact/UmUiggz1iawgkbN2utNkiy) con `asset: true` y actualiza el documento `pedidos/20261202-reel-gimnasios-clases` con `ArtifactData`: `estado: "lista"`, `archivos: [{id, nombre, tipo}]` y `caption`. Mientras trabajas, ponlo en `estado: "en-produccion"`.
- Agrega a *Aprendizajes* de la ficha lo que salga de esta pieza.
```
