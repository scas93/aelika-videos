# Campaña c20261207-pedidos-de-rosca-de-reyes · Pedidos de Rosca de Reyes

Semana del lun 7 dic 2026. 7 piezas (1 reel, 2 historias, 3 posts, 1 carrusel), todas en `por-revisar` el 2026-12-04.
Esta carpeta guarda lo que comparten: escenas de la app (`escenas.tsx`) y este brief. Assets compartidos en
`public/marketing/c20261207-rosca/` (fotos de producto, logo, música, efectos).

## Prompt de la campaña (original)

> **Narrativa de la semana:** Las panaderias tienen muchisimas solicitudes durante el dia de reyes para roscas y no se dan
> abasto para los contestar los pedidos y empezar la produccion. esto puede llevar a errores en produccion, no contestar
> mensajes a tiempo y que se vayan con la competencia, etc..
> **Negocios:** Mayoreo / B2B y Panaderías · **Argumentos:** 1. Tu WhatsApp contesta solo · 2. Encargos en orden ·
> 3. Pagan por adelantado · **CTA:** Pide una demo · **Acento de la serie:** rosa
>
> | Día | Hora | Pieza | Papel | Pedido |
> |---|---|---|---|---|
> | Lun 7 dic | 19:00 | Reel | Atraer: El problema y la solución, con el flujo en la app | `20261207-reel-b2b-whatsapp` |
> | Mar 8 dic | 12:00 | Historia | Conversar: Encuesta sobre el problema | `20261208-historia-panaderias-whatsapp` |
> | Mar 8 dic | 19:00 | Post | Convencer: Un argumento fuerte, con foto | `20261208-post-b2b-encargos` |
> | Mié 9 dic | 19:00 | Carrusel | Explicar: Paso a paso, para guardar | `20261209-carrusel-panaderias-encargos` |
> | Jue 10 dic | 12:00 | Historia | Mostrar: La app en corto + Responde DEMO | `20261210-historia-b2b-encargos` |
> | Vie 11 dic | 19:00 | Post | Convencer: Un argumento fuerte, con foto | `20261211-post-b2b-adelantado` |
> | Dom 13 dic | 19:00 | Post | Recordar: El problema en una pregunta | `20261213-post-panaderias-whatsapp` |
>
> Reglas: misma narrativa desde el papel de cada pieza; reutilizar fotos, voces y música; revisión obligatoria (`por-revisar`).

## Decisiones de la serie

- **Un negocio de ejemplo para toda la semana:** *Panadería La Espiga* (ficticio; logo hecho en el repo, productos de Gemini).
  B2B se cuenta como panaderías que venden roscas por mayoreo (oficinas, cafeterías): el cliente encarga 4 roscas grandes,
  2 de nata y 3 chocolates para el **miércoles 6 de enero a las 9:00**.
- **Flujo `encargos`:** WhatsApp con el asistente (menú: Encargar roscas / Ver mis pedidos / Horarios y ubicación) →
  `pickupStorefront` en modo solicitud (sin cobro) → el negocio confirma (no se muestra: "lo que ve el negocio: no") →
  `pickupPay` sin propuesta (pago con tarjeta) → confirmado.
- **Reutilizado:** escenas de la app en las 7 piezas · una pista de música (ElevenLabs, 30 s) en el reel y la historia del jueves ·
  whoosh, notificación y ding del reel de gimnasios · ganchos sin repetir y una foto distinta por pieza.
- **Ganchos del estudio tal cual** (regla del pedido), aunque dos no son de la temporada: "un pastel para el sábado" (carrusel)
  y "un lugar apartado" (post del viernes). La narrativa entra en la bajada, el caption y las fotos.

## Prompts de Gemini (gemini-2.5-flash-image, 1 opción cada una, todas usables)

Cierre común: "Estilo documental, lente de 35 mm, poca profundidad de campo, colores cálidos y neutros, ligeramente
desaturado. Sin texto, sin letreros, sin logotipos, sin etiquetas, sin pantallas legibles."

- Productos (1:1): "<producto>. Fotografía de producto realista vista desde arriba en ángulo de 45 grados, sobre una mesa de
  madera clara, luz natural de ventana, fondo neutro desenfocado, colores cálidos. Sin texto, sin logotipos, sin etiquetas."
  (rosca grande con ate e higos, rosca rellena de nata cortada, mini roscas en charola, caja kraft abierta con rosca,
  jarro de chocolate, charola de conchas).
- Reel (9:16): panadera cobrando con el celular en la otra mano, clientes desenfocados, roscas en la vitrina, "la mitad
  superior es pared lisa clara o ventana desenfocada" · libreta de pedidos con anotaciones borrosas e ilegibles, papelitos,
  celular boca abajo, roscas al fondo.
- Historia del martes (9:16): panadera acomodando roscas en una vitrina de madera.
- Historia del jueves (9:16): encargado apilando cajas kraft sin marcas con roscas para una entrega por mayoreo.
- Post del martes (4:5): obrador, panadero sacando una charola de roscas del horno, racks llenos.
- Carrusel (4:5): clienta de espaldas frente a la vitrina de roscas escribiendo en su celular.
- Post del viernes (4:5): cajas kraft cerradas con roscas apartadas en un estante al atardecer, local vacío.
