# 20261203-post-b2b-conciliacion

Post fijo de Instagram (1080×1350) para mayoreo / B2B. Composición: `IgPostB2bConciliacion` (`config.tsx`, escena
`src/scenes/post-foto.tsx`). Exporta con `npm run render -- IgPostB2bConciliacion`
→ `out/marketing/20261203-post-b2b-conciliacion/20261203-post-b2b-conciliacion.png`.

## Estado

- **Lista** (2026-12-03): PNG subido al estudio (asset `2ba3aa39278df3fa189db0a58a9d34bb`) y pedido en `estado: "lista"`.

## Decisiones (sobre el pedido)

- **Problema → solución en una lámina:** el problema como eyebrow ("Sin cruzar depósitos a mano") y el gancho, que es la
  solución, como titular grande: "Tu conciliación **se hace sola**." (resaltado en violeta).
- **Los tres argumentos, en orden:** el 1 (conciliación) en la bajada, "Cada pago queda ligado a su pedido."; el 2 y el 3
  como palomitas: "Entra directo a tu ERP" y "Crédito, recordatorios y pronto pago". No son pasos, así que no van numerados
  (nueva prop `puntos` de `PostFoto`).
- **Texto de apoyo del pedido:** repetía el gancho; quedó como bajada solo con la parte nueva.
- **CTA:** píldora blanca "Pide una demo" (sin ícono de WhatsApp) y logo de Aelika abajo a la derecha.
- **Caption:** con las frases de los tres argumentos, unidas para que no empiecen dos oraciones con "Y", y "catálogo" en vez
  de "menú" (en mayoreo se pide de un catálogo). Mismos hashtags.
- **Foto:** de dos opciones, la de más pared libre arriba y un encargado con una tabla de hojas (el problema: conciliar a mano).
  Las hojas y las etiquetas de las cajas no se leen.

### Prompt de Gemini

> Fotografía realista de un encargado revisando y contando cajas de cartón apiladas en la bodega pequeña de un distribuidor
> mayorista en México, con una tabla con hojas en la mano. Luz natural que entra por una puerta de cortina abierta, por la
> mañana. Vertical 4:5, plano medio, cámara a la altura de los ojos. Espacio libre arriba para texto: el tercio superior es
> pared lisa o techo desenfocado sin objetos; la persona y las cajas en la mitad inferior. Estilo documental, lente de 35 mm,
> poca profundidad de campo, colores cálidos y neutros, ligeramente desaturado. Sin texto, sin letreros, sin etiquetas
> legibles en las cajas, sin logotipos, sin pantallas legibles.

## Pedido original (Estudio de contenido)

```
# Pedido de contenido de Instagram · Aelika

Usa la skill `contenido-instagram` (ficha `src/videos/marketing/TIPO.md`) y la guía de diseño Aelika Redes (`guia-redes/project/`, https://claude.ai/artifact/2UiQVtvHVhiqWiZvK5nGdK). El guion es un punto de partida: mejóralo siguiendo la guía, sin cambiar los argumentos de venta, el gancho elegido ni la llamada a la acción, y dime qué decidiste.

**Pieza:** `20261203-post-b2b-conciliacion` (pedido guardado en el estudio: `pedidos/20261203-post-b2b-conciliacion`)
**Categorías:** formato `post` · negocio `b2b` · argumentos `conciliacion, erp, cobranza` · flujo `pedir`
**Formato:** post 4:5 1080×1350
**Para:** Mayoreo / B2B · **Flujo que se muestra:** Pedir y pagar desde WhatsApp · **Cómo lo contamos:** Problema → solución
**Argumentos de venta** (en orden; el primero manda): 1. Conciliación automática ("Y cada pago queda conciliado solo con su pedido.") · 2. Nos conectamos con tu ERP ("Y todo entra directo a tu ERP, sin capturar nada.") · 3. Reglas de cobranza a tu medida ("Con tus reglas de cobranza: crédito, recordatorios de pago y descuento por pronto pago.")
**Mensaje principal:** Cada pago queda ligado a su pedido: tu conciliación se hace sola.
**Gancho:** Tu conciliación se hace sola.
**CTA:** Pide una demo
**Mostrar la app en teléfono:** no · **Mostrar lo que ve el negocio:** no

## Contenido sugerido

| # | Texto principal | Texto de apoyo | Visual | Fuente |
|---|---|---|---|---|
| 1 | Tu conciliación se hace sola | Cada pago queda ligado a su pedido: tu conciliación se hace sola. | Foto protagonista | Gemini |

## Visuales

**Fotos subidas:** ninguna.

**Gemini** (si faltan fotos; plantilla de la guía): Encargado revisando cajas apiladas en una bodega pequeña, en un negocio pequeño en México, luz natural, 4:5, espacio libre para texto. Sin texto, sin logotipos, sin pantallas legibles.

## Caption y hashtags

Tu conciliación se hace sola.
Con Aelika tus clientes piden desde WhatsApp, eligen de tu menú y pagan en dos toques. Y cada pago queda conciliado solo con su pedido. Y todo entra directo a tu ERP, sin capturar nada. Con tus reglas de cobranza: crédito, recordatorios de pago y descuento por pronto pago.
Pide tu demo: el enlace está en nuestro perfil.

#mayoreo #distribuidores #contabilidad #erp #aelika

## Entregables y guardado

- PNG por lámina a 1080×1350 + `caption.txt` en `out/marketing/20261203-post-b2b-conciliacion/`.
- Fuente en el repo: `src/videos/marketing/20261203-post-b2b-conciliacion/` con `brief.md` (este pedido completo) y su config. Id de composición en Remotion: `IgPostB2bConciliacion`.
- Al terminar, sube los archivos finales (MP4/PNG) al estudio (https://claude.ai/artifact/UmUiggz1iawgkbN2utNkiy) con `asset: true` y actualiza el documento `pedidos/20261203-post-b2b-conciliacion` con `ArtifactData`: `estado: "lista"`, `archivos: [{id, nombre, tipo}]` y `caption`. Mientras trabajas, ponlo en `estado: "en-produccion"`.
- Agrega a *Aprendizajes* de la ficha lo que salga de esta pieza.
```
