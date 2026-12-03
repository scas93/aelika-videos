# Tipo: Demo comercial

## Para qué es

Herramienta de **venta**. Simula el flujo completo de un cliente final con la **marca de un prospecto**
(su logo, colores, productos y precios) para que el dueño del negocio se imagine usando Aelika.
Se manda **uno a uno** al prospecto (WhatsApp, correo, reunión), no se publica en redes.

- **Quién lo ve:** el dueño o encargado del negocio (el prospecto), no su cliente final.
- **Qué debe sentir:** "así se vería *mi* negocio funcionando con Aelika".
- **Duración:** 60–70 s está bien. Estructura: intro de Aelika → flujo en el teléfono → add-ons → outro con contacto de ventas.

## Dos variantes

| Variante | Cuándo | Datos | Ejemplo |
|---|---|---|---|
| **Personalizada** | Para un prospecto concreto | Reales del prospecto (nombre, logo, menú, precios, reseñas). Si no hay, se quitan, no se inventan | Casa Occidente, Detona, La Carnicería Lira |
| **Genérica de giro** | Para mandar a muchos negocios del mismo giro | Marca ficticia; datos de ejemplo permitidos. La narración **no** menciona el nombre del negocio, para reutilizarla al personalizar | Pulso Studio (fitness) |

## Estructura de beneficios (preferida desde 2026-12-03)

El que compra es el **dueño**, no su cliente: el video vende **beneficios para el negocio** y el flujo del cliente
solo sirve de prueba. Orden (base `super-generico`):

1. **Gancho** con el dolor del dueño (pregunta) → 2. **Dolor de hoy** (`painScene`: bandeja saturada + 4 tarjetas)
→ 3. **La solución en una frase** (`solutionScene` con los 3 beneficios) → 4–6. **Tres beneficios**, cada uno con
`chapterScene` y su prueba en pantalla, **más del lado del negocio** (iPad/panel) que del cliente → 7. **Antes vs. con Aelika**
(`beforeAfterScene`) → outro con llamada.

| Giro | Dolor del gancho | 1 · Ahorras tiempo | 2 · Cobras seguro | 3 · Vendes más |
|---|---|---|---|---|
| Súper / carnicería | WhatsApp y teléfono saturados | Pedido completo al iPad (`tabletOrders`) | Llega pagado; transferencias solas (`tabletPayments`) | Campañas y recompra (`tabletCampaign`) |
| Panadería | Encargos por WhatsApp que se pierden | Solicitud con hora, confirmación en el panel | Pago al confirmar | Encargos de temporada, recordatorios |
| Gimnasio | Recepción apartando lugares por WhatsApp/teléfono | El cliente reserva y paga solo; "¡Clase llena!" en el panel | Paquetes y mensualidades pagados al reservar | Campaña a quienes tomaron **clase de prueba y no compraron paquete** → compran su paquete |
| Café | Filas en hora pico | Pedido directo a barra / iPad | Pagado antes de preparar | Lealtad, más pedidos en hora pico |

- El flujo del cliente va **recortado** (`trimScene`) y con subtítulos dichos desde el negocio (`withSubs`): "Nadie de tu equipo anota nada".
- **Sin precio** en el video (se deja para la llamada); el CTA es "Agendemos 15 minutos".

## Onboarding: qué preguntar

Pregunta solo lo que falte (revisa primero lo que el usuario ya dio). Guarda las respuestas en
`src/videos/demos/<negocio>/brief.md` (`npm run new` lo crea con esta misma estructura).

1. **Variante:** ¿personalizada (para quién) o genérica (de qué giro)?
2. **Giro y flujo:** citas (barbería, spa, consultorio), clases (estudio, gimnasio), pedidos (restaurante, carnicería, panadería)… ¿o un flujo que todavía no existe?
3. **Marca:** nombre comercial, logo y colores (o su Instagram/web para sacarlos).
4. **Catálogo:** 4–8 productos, servicios o clases con precio; extras o variantes; personal si aplica (nombre y especialidad).
5. **Operación:** forma de pago (tarjeta, Apple Pay, efectivo), entrega o recolección (y con qué servicio, p. ej. Uber), anticipación, horarios, sucursal.
6. **Canales de entrada:** de dónde llegan sus clientes (Google Maps, Instagram, Facebook, web, QR, Linktree).
7. **WhatsApp:** nombre del contacto, saludo del bot, opciones del menú, 1–2 preguntas frecuentes.
8. **Cierre:** add-ons a mostrar (máx. 4) y lema/CTA del outro.
9. **Voz y música:** voz (por defecto la del giro, ver abajo) y pista (por defecto *Sunset Groove*).

## Assets necesarios

| Asset | Especificación | Si no lo hay |
|---|---|---|
| Logo | PNG cuadrado ≥ 400 px; ideal el avatar redondo de su Instagram | Recortar el avatar de una captura de su perfil (`public/lacarniceria-lira/logo.png` se hizo así) |
| Foto de portada | Horizontal, del lugar o del producto estrella; se usa en la portada del storefront y en la tarjeta de WhatsApp | Wikimedia Commons por API (ver Aprendizajes) |
| Fotos de producto/clase | Cuadradas ≥ 600 px, una por producto del menú (pedidos) o 1–2 de clase/servicio | Wikimedia Commons; anotar créditos en `public/<negocio>/CREDITOS.md` |
| Capturas de Instagram | Perfil, historias destacadas y 9 fotos del feed, si se usa la escena de Instagram | Omitir la escena de Instagram y usar `entryPoints` |
| Voz | Guion en `narracion.json`; ElevenLabs. Defaults: Sarah (femenina) o Eric (masculina) | — |
| Música | `public/musica/sunset-groove.mp3` (no va en el repo; la tiene el usuario) | Pedirla al usuario |

## Bases de las que partir (`npm run new -- <base> …`)

| Flujo | Base | Escenas |
|---|---|---|
| Citas | `casa-occidente` | Instagram → Linktree → WhatsApp → `appointmentsStorefront` → confirmación en WhatsApp |
| Clases (personalizada) | `detona` | `entryPoints` → WhatsApp → `classesStorefront` |
| Clases (genérica) | `pulso-studio` | igual que Detona, con textos neutros |
| Pedidos de comida | `lacarniceria-lira` | `entryPoints` → WhatsApp → `ordersStorefront` (Uber o recoger, Apple Pay) |
| Gimnasio genérico (cliente reserva → gimnasio en el panel, teléfono y tablet) | `fuerza-gym` | `entryPoints` → WhatsApp → `classesStorefront` (último lugar) → `classFullPanel` (notificación de clase llena → detalle) → `weekClassesTablet` (calendario de la semana) |
| Pedido para recoger con confirmación (dos perspectivas) | `karmele` | WhatsApp → `pickupStorefront` (solicitud) → aviso a la encargada → `orderPanelReview` (confirmar o proponer hora) → propuesta por WhatsApp → `pickupPay` (aceptar y pagar con tarjeta) → confirmación |
| Cafetería para recoger ya (genérica, dos perspectivas con iPad) | `cafe-aurora` | `entryPoints` → WhatsApp → `pickupStorefront` con `now` (pagar en tienda o tarjeta/Apple Pay) → confirmación → aviso en el teléfono del local → `tabletOrders` (iPad) |
| Pide y pasa a recoger sin fila (cafetería genérica) | `cafe-aurora-recoger` | WhatsApp → `pickupStorefront` con `now.times` (ahorita / 30 / 45 / 60 min / otra hora; en tienda, tarjeta o Apple Pay) → aviso al encargado → `orderPanelView` (teléfono) → `tabletOrders` (iPad) |
| **Estructura de beneficios · supermercados** (APROBADO: el video genérico de súper) | `super-generico` | `painScene` → `solutionScene` → `chapterScene` + WhatsApp + `ordersStorefront` recortado + `tabletOrders` → `chapterScene` + `tabletPayments` → `chapterScene` + `tabletCampaign` + oferta por WhatsApp → `beforeAfterScene` |
| **Estructura de beneficios · gimnasios** (APROBADO: el video genérico de gimnasios) | `gym-generico` | `painScene` → `solutionScene` → `chapterScene` + WhatsApp (Hola → Reservar clase / Preguntas frecuentes) + `classesStorefront` recortado con `conGloboSinApp` + `classFullPanel` → `chapterScene` + `tabletPayments` (paquetes y mensualidades, `labels`) → `chapterScene` + `tabletCampaign` (socios que no vienen) + mensaje por WhatsApp → `beforeAfterScene` |
| **Estructura de beneficios · cobranza B2B** (APROBADO: el video genérico de cobranza B2B) | `b2b-cobranza` | `painScene` → `solutionScene` → `chapterScene` + `erpSyncScene` (ERP → liga → correo/WhatsApp) + `emailInvoice` + `payLinkScene` (total/abono, tarjeta/transferencia/OXXO) → `chapterScene` + `rulesTablet` (reglas de cobranza) → `chapterScene` + `tabletPayments` (labels de pedido, "Factura timbrada") → `beforeAfterScene` |
| App real grabada | `grabacion/` (Karmele, Banetto) | Otro método: ver skill `video-grabacion` |

## Reglas de calidad

- **Fidelidad:** muestra solo funciones que Aelika tiene. Ante la duda, pregunta antes de agregarla.
- **Le habla al dueño:** subtítulos, add-ons y narración en perspectiva del negocio ("tus clientes te escriben…", "tu asistente responde…"), no del cliente final.
- **Datos:** en las personalizadas, reales o ninguno; en las genéricas, de ejemplo y verosímiles. Avisa al usuario qué datos son de ejemplo.
- **Neutralidad en genéricas:** "tus clientes", "coach", "tu estudio o gimnasio"; nada que dependa del nombre del negocio en la voz.
- **Antes de entregar:** `npm run check -- <Id> --sheet` sin errores, revisa la hoja de cuadros y avisa créditos de fotos.

## Aprendizajes

Agrega aquí, con fecha, lo que aprendas en cada demo. Es la memoria de este tipo de video.

- **2026-11-18 · Detona** — El copy va dirigido a la dueña del estudio ("tus alumnas", "tu estudio"), no a la clienta. La portada puede usar la pantalla final del outro (`cover: {useOutro: true}`).
- **2026-11-19 · La Carnicería Lira** — Para pedidos con envío, muestra productos y envío **por separado** y la cotización de Uber (precio + tiempo) antes de pagar. Restaurante sin fotos propias: Wikimedia Commons (Unsplash y Pixabay bloquean descargas automáticas; no intentar saltarlo).
- **2026-11-19 · Narración** — En el plan gratuito de ElevenLabs solo sirven las voces de la cuenta (Sarah, Eric…), no las mexicanas de la biblioteca. Frases largas se enciman con la siguiente: acórtalas y regenera solo esas para ahorrar caracteres.
- **2026-11-19 · Pulso Studio** — Una genérica de giro reutiliza la misma narración en cada versión personalizada si la voz no dice el nombre del negocio. Etiquetas fijas como "Instructora" deben ser configurables (`coachRole`).
- **2026-11-20 · Proceso** — Ancla la narración a marcas de escena (`{scene, mark}`) en vez de segundos: al cambiar una escena, la voz se acomoda sola.
- **2026-11-11 · Karmele/Banetto (grabación)** — Grabando la app real: forzar escala 3×, quitar `backdrop-filter` y un pixel que cambie cada 33 ms para tener ~40 fps; buscar botones por texto visible y productos por nombre, nunca por índice.
- **2026-11-23 · Karmele (dos perspectivas)** — Para mostrar al cliente y al negocio, alterna escenas de WhatsApp y marca cada una con `perspective: {label, sub, icon, color}`: aparece una etiqueta arriba del teléfono que se mantiene hasta que otra escena la cambie. Usa otro color para el negocio y `avatar` en el chat de la encargada (hoy: `<SimboloAelika size={24}/>` de `src/marketing/marca.tsx`). Los mensajes con imagen (`image`) sirven para datos de transferencia y comprobantes. Si staging aún no tiene el flujo nuevo, simúlalo imitando el diseño real (`pickupStorefront`) y anótalo en el brief. Con varios cambios de chat, alarga las pausas (`pause`) donde la narración es larga para que no se encimen frases. `npm run new` ya no sobrescribe archivos existentes en `public/<carpeta>/`.
- **2026-11-23 · Karmele (ajustes del usuario)** — Los productos deben ser del menú real del negocio (verificarlos en su tienda). No marques horarios como "lleno" si quien decide es la encargada. Al cliente no se le pone nombre en la voz ni en los chats ("tu cliente"); el nombre solo aparece donde la app lo pide (formulario, aviso del pedido) y nunca debe ser el del usuario.  Regenera solo las frases que cambian con `--only 2,4,6`.
- **2026-11-23 · Karmele (gestión en el panel)** — El negocio **no** gestiona pedidos respondiendo en WhatsApp: recibe un aviso del chatbot del negocio ("Karmele Chatbot") con pie "Mensaje automático de Aelika" y botón "Ver pedido" (`footer`, `cta`, `tapCta`), que abre el panel de Aelika en el navegador de WhatsApp; ahí acepta/rechaza, da el motivo, propone horario o marca pagado (`orderPanelReview`, `orderPanelPayment`), y Aelika avisa al cliente automáticamente. Diseño del panel según capturas de Banetto: título grande, estado en píldora, tarjetas con borde y botones con contorno ("Marcar pagado").
- **2026-11-23 · Karmele (flujo de solicitud)** — El flujo real de pedidos con confirmación: el cliente envía una **solicitud sin cobro**; el negocio **confirma la hora o propone otra** en el panel; el bot manda link de pago o link de propuesta (aceptar → pago; rechazar → cancela); el pago es con tarjeta en esa página. Sin transferencias ni comprobantes. Antes de armar un flujo nuevo, pide al usuario el flujo paso a paso: cambió tres veces en este video. No pongas datos bancarios si el pago no es por transferencia.
- **2026-11-23 · Karmele (ajustes de voz y menú)** — La voz no enumera lo que el cliente pide ("arma su pedido en el menú en línea" basta) ni explica caminos que no se ven en pantalla: confunde. Horarios cada 30 min. Un producto de temporada va primero y destacado (`badge` en `pickupStorefront`). Los avisos al negocio llevan "Ver pedido" y "Hablar con cliente" (`cta` + `cta2`).
- **2026-11-23 · Karmele (terminado)** — Aprobado tras 6 versiones. Lo que más cambió fue el flujo de negocio, no el diseño: en la próxima demo con flujo nuevo, confirma el flujo completo (quién hace qué, dónde y cómo se paga) antes de producir.
- **2026-11-23 · Café Aurora** — Para fotos de cafetería/panadería, el sitio de Banetto (panaderiabanetto.com) tiene bebidas y pan en 1200 px; se encontró desde su storefront de staging. Para mostrar que el local recibe pedidos en un iPad, `tabletOrders` dibuja un iPad horizontal como capa sobre el lienzo (tapa el teléfono); la interfaz se dibuja a 740 px y se escala para que el texto se lea. El pedido "para recoger ya" usa `pickupStorefront` con `now` (sin datos ni fecha).
- **2026-11-23 · Café Aurora (terminado)** — Aprobado en la primera versión: una sola tanda de preguntas al inicio (marca, pago, cuándo recoge, qué hace el local) dejó el flujo claro antes de producir.
- **2026-11-23 · Café Aurora · pedido anticipado (descartado)** — Reusar la marca y las fotos de otra genérica (`A = cafe-aurora/…`) arma una serie sin repetir assets. En `pickupStorefront`, los productos de las filas 1–2 deben terminar de agregarse antes del scroll (frame ~128): pide pocas piezas de esos y deja uno de la fila 3 para después del scroll.
- **2026-11-23 · Café Aurora · recoger sin fila** — En cafeterías el cliente **no** espera confirmación: elige, paga y listo (un solo paso); la confirmación de hora tipo Karmele es para panaderías con encargos. El argumento de venta es "sin hacer fila". No inventes motivos de compra ("para una junta") ni etiquetes el flujo ("anticipado"). Del lado del negocio, mostrar primero el teléfono del encargado y luego el iPad.
  Después pidió menú solo de pan y que el cliente pueda elegir día y hora (`now.custom`: al tocar "Otra hora" aparecen días y horarios).
- **2026-11-24 · Maké (repostería, personalizada)** — Productos, fotos y precios se pueden sacar del menú del negocio en **Rappi**: la página trae un `__NEXT_DATA__` con `corridors[].products[]` (nombre, precio, imagen en `images.rappi.com.mx/products/<archivo>`). Para "recoger otro día" sin opciones rápidas usa `now.custom.direct` en `pickupStorefront` (días desde mañana, horarios cada hora). Del lado del negocio, la comanda impresa es `thermalPrinter` (capa sobre el lienzo, como `tabletOrders`). El canal `igpost` de `entryPoints` muestra un post con botón "Enviar mensaje de WhatsApp". **Créditos de ElevenLabs:** el plan gratuito (10 000 caracteres al mes) se acaba rápido entre varias sesiones; revisa `GET /v1/user/subscription` antes de generar y regenera solo las frases que cambian.
- **2026-11-24 · Maké (voz)** — Si la primera frase es larga, alarga el intro con `intro: {len}` en vez de recortarla (el flujo y la voz se recorren solos). `npm run check` señala encimados y silencios: se arreglan alargando la escena (`pause` del turno de WhatsApp) o la frase. La cuenta de ElevenLabs ya está en **Starter** (30 000 créditos al mes, licencia comercial y voces de la biblioteca, incluidas las mexicanas).
- **2026-11-24 · Maké (checkout formal)** — El usuario no quiere elegir día y hora en la misma pantalla que el pago: prefiere un **checkout formal por pasos** (`pickupStorefront` con `now.steps`: Carrito › Tus datos › Recogida › Pago, con barra de progreso, calendario con días cerrados, horarios en cuadrícula y resumen con "Cambiar"). WhatsApp **no** manda los datos del cliente: se teclean en "Tus datos". En Maké pidió usar sus propios datos (Santiago Castro) como cliente; en otras demos, pregunta antes de usar un nombre real.
- **2026-11-24 · Maké (terminado)** — Aprobado tras 4 versiones. Lo que más pesó: checkout formal por pasos, recoger otro día con horarios cada hora, y del lado del negocio teléfono → tablet → comanda impresa. Si el repo avanzó en otra sesión, no forzar el push: reconstruir sobre `main` y reusar las piezas existentes.
- **2026-11-24 · Fuerza Gym** — En gimnasios el lado del negocio **no** usa WhatsApp: todo pasa en el panel de Aelika (notificación "¡Clase llena!" → detalle con asistentes, paquete y lista de espera; módulo "Clases de la semana" en calendario con coach y asistencia). Que el cliente reserve el **último lugar** conecta las dos perspectivas. Un calendario semanal en tablet necesita acercamiento (`weekClassesTablet` hace zoom a la clase destacada) para leerse en el celular. La API de Wikimedia limita búsquedas seguidas: espaciarlas y reusar fotos ya acreditadas de otra demo.
- **2026-12-03 · Alekka (repostería, personalizada)** — El usuario puede mandar el menú como imagen y las fotos en una **carpeta de Google Drive** compartida: se lista con `drive.google.com/embeddedfolderview?id=<carpeta>` y se baja cada archivo con `drive.usercontent.google.com/download?id=<archivo>&export=download` (los dos hosts ya están permitidos). Las fotos de estudio vienen verticales con el producto chico: arma hojas de contacto con el número de archivo para elegir y recorta cuadrado al producto (umbral de oscuros + `-trim`). Para "recoger hoy u otro día" usa el checkout por pasos con `firstLabel: 'HOY'` y `slotsOff`. Si un dato real no está en la web (dirección, Instagram), pídelo al usuario en vez de inventarlo. Reusa las frases de voz idénticas de otra demo copiando sus MP3 y genera solo las nuevas (`--only`).
- **2026-12-03 · Súper genérico (estructura de beneficios)** — El usuario pidió dejar de contar el flujo del cliente y hablarle al dueño: problema → 3 beneficios para el negocio → antes/después → llamada (ver "Estructura de beneficios"). Decisiones: **sin precio** en el video, competir contra **WhatsApp y teléfono manual**, y se vale mostrar funciones de Fase 2. Escenas nuevas en `src/scenes/negocio.tsx` (dolor, solución, capítulo, pagos y campañas en iPad, antes/después) y `trimScene` (`src/scenes/trim.tsx`) para recortar escenas largas. `perspective: null` quita la etiqueta de perspectiva en pantallas de título. Para una marca ficticia, Gemini da fotos de producto limpias y parejas (fondo gris claro, sin etiquetas); el logo se hizo en SVG y se rasterizó con Chromium (ImageMagick no tiene `rsvg`).
- **2026-12-03 · Marca nueva en todas las demos (lo pidió el usuario)** — Las demos usaban el logo y la guía iniciales (triángulo verde-azul, "Aelika" con mayúscula, degradados del color del prospecto en el lienzo, emojis como íconos). Se borró `src/aelika/` y todo lo de Aelika (intro, outro, portada, fondo, subtítulos, etiquetas, add-ons, escenas del negocio, iPad) sigue el sistema de diseño de aelika.com vía `src/core/aelika.tsx`. Regla: **la marca del prospecto solo dentro de sus pantallas**; fuera de ellas, Figtree, tinta, una frase resaltada en `accentText`, trío solo como relleno, sin degradados ni emojis. Antes de usar una pieza de marca, compárala con el sistema de diseño actual.
- **2026-12-03 · MP4 que no se veía** — El render salía en `yuvj420p` (rango completo) y el usuario no lo pudo reproducir en la app. `npm run render` ahora recodifica a `yuv420p` estándar con `+faststart`. Para verlo en el chat, manda además una copia ligera (720p, ~5 MB).
- **2026-12-03 · Súper genérico v2 (ajustes del usuario)** — (1) El chatbot contesta el "Hola" con botones **Hacer pedido / Preguntas frecuentes** (`buttons` + `tapButton`) y luego manda la tienda. (2) Para súper, la tienda abre en una **cuadrícula de pasillos** (`ordersHome` + `home` en `ordersStorefront`; los productos llevan `aisle` y el chip del pasillo se activa al pasar por ellos). (3) Señalar **"Sin descargar aplicaciones"** sobre la barra del navegador (globo de `ordersHome`) y decirlo en la voz. (4) Toda notificación de WhatsApp en el teléfono lleva el **logo real de WhatsApp** (`IconoWhatsApp`), no un globito genérico.
- **2026-12-03 · Súper aprobado + Gimnasio genérico** — El usuario aprobó `super-generico` como **el** video genérico de supermercados. Pidió el de gimnasios con la misma fórmula (`gym-generico`): mismos bloques, con "apartar lugares" en vez de "tomar pedidos", "cobras por adelantado" (paquetes y mensualidades) y "llenas tus clases" (campaña a socios que no vienen). Las escenas del negocio aceptan textos por giro (`painScene.accent`, `tabletPayments.labels`, `tabletCampaign.resultLabels`) y el globo "Sin descargar aplicaciones" se pone a cualquier storefront con `conGloboSinApp(escena, desde, hasta)` (en frames sin zoom). **Al usuario se le manda solo la versión ligera** (`npm run render` ya la saca por defecto; `--completo` para la final).
- **2026-12-03 · Gimnasio genérico aprobado** — El usuario pidió que la campaña fuera al grupo **"clase de prueba sin paquete"** (convierte pruebas en paquetes), no solo a los que dejaron de venir: es la audiencia que más le importa al dueño de un gimnasio. Para otros giros, busca la audiencia equivalente (quien probó y no volvió a comprar).
- **2026-12-03 · Cobranza B2B (genérico, distribuidora mayorista)** — Para un cliente cuyo ERP conectamos, la fórmula de beneficios es: **cobras más rápido** (ERP → liga de pago con la imagen del negocio por correo o WhatsApp → tarjeta, transferencia u OXXO), **se adapta a tus reglas** (crédito y vencimientos, pagos parciales, recordatorios programados, pronto pago + "las que ya manejes") y **cero captura** (el pago regresa al ERP, conciliado). El usuario pidió no usar un ERP neutro sino decir "el ERP que ya usa tu empresa, como Odoo, SAP o CONTPAQi" (solo nombres en texto, sin logos de terceros). Escenas en `src/scenes/cobranza.tsx`. En chips de tablet usa `whiteSpace: 'nowrap'` ("15 días" se partía).
- **2026-12-03 · Cobranza B2B v2 (ajustes del usuario)** — (1) En cobranza **WhatsApp no es protagonista**: solo es uno de los canales para mandar la liga ("por donde más le convenga a tu cliente"); se quitó la escena de chat y el dolor ya no es una bandeja de WhatsApp sino **tu equipo persiguiendo clientes** (correos y llamadas salientes: `painScene.inbox` + `via: 'mail'`). (2) El **pronto pago solo va en las reglas**, no en el ejemplo del pago. (3) **La factura la hace el ERP**: Aelika cobra un *pedido* y le regresa la info del pago al ERP para que **timbre la factura**; nunca digas que Aelika manda facturas.
- **2026-12-03 · Cobranza B2B v3** — El usuario pidió decir **"tienda de conveniencia"** en vez de OXXO (voz y pantallas). Escucha la voz: ElevenLabs dijo "…las que ya manejes" y se oía como "lo que llaman ejes"; para revisar qué se entiende, transcribe los MP3 con `api.elevenlabs.io/v1/speech-to-text` (`model_id=scribe_v1`) y evita frases cortas ambiguas al final de una lista.
