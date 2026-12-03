# Brief · Súper genérico (Súper La Esquina)

- **Tipo:** demo comercial · **variante:** genérica de giro (supermercados) · **Id:** `SuperGenerico` · **fecha:** 2026-12-03
- **Estructura:** **de beneficios** (le habla al dueño, no a su cliente). Primera demo con esta estructura; ver "Estructura de beneficios" en `../TIPO.md`.
- **Estado: APROBADO (2026-12-03) — es EL video genérico para supermercados.** No cambiarlo sin que el usuario lo pida;
  para un súper concreto, copiarlo con `npm run new -- super-generico <carpeta> <Id> "Nombre"`.
- **Duración:** ~87 s. Voz **Eric**, música *Sunset Groove*.

## Decisiones del usuario
- El video habla de los beneficios **para el negocio** y de por qué le conviene: tiempo del equipo, cobro seguro, más ventas.
- **Sin precio** en el video: se deja para la llamada.
- Se compite contra **el WhatsApp y el teléfono manual** (no contra las apps de delivery).
- Se puede mostrar **todo**, incluidas las funciones de Fase 2 de la propuesta de Lira (envío con Uber, transferencias que se confirman solas, campañas).

## Guion (escenas → voz)
1. Gancho (intro): ¿cuántas horas pasa tu equipo tomando pedidos por WhatsApp y teléfono?
2. Dolor (`painScene`): bandeja de WhatsApp saturada + llamada → 4 tarjetas (contestar, anotar, confirmar qué hay, perseguir pagos).
3. Solución (`solutionScene`): "Tu WhatsApp se convierte en tu súper en línea" + 3 beneficios.
4. Beneficio 1 · Tu equipo deja de tomar pedidos: WhatsApp → storefront **recortado** (`trimScene`) → iPad con el pedido completo y pagado.
5. Beneficio 2 · Cobras antes de surtir: `tabletPayments` (tarjeta, Apple Pay, transferencia que se confirma sola, "Por cobrar $0").
6. Beneficio 3 · Vendes más: `tabletCampaign` (audiencia → enviar → resultados) → al cliente le llega la oferta y vuelve a pedir.
7. Antes vs. con Aelika (`beforeAfterScene`) → outro "Agendemos 15 minutos".

## Assets y origen
- Marca ficticia **Súper La Esquina**: logo SVG hecho a mano; fotos de producto y portada con Gemini (`public/super-generico/CREDITOS.md`).

## Datos de ejemplo (no reales)
- Precios de productos, pedidos (#2145–#2163), clientes (Laura R., etc.), cobrado del día ($18,420), audiencias (1,284 / 214 / 131)
  y resultados de la campaña (29 pedidos, $16,940). Envío con Uber $39 · 25–35 min.

## Pendiente
- Música: `public/musica/sunset-groove.mp3` no está en esta sesión (pedírsela al usuario antes de renderizar).
- Para personalizar a un súper: cambiar `brand`, productos y fotos; la voz no dice el nombre del negocio.

## Cambios v2 (2026-12-03)
- Chatbot: "Hola" → botones Hacer pedido / Preguntas frecuentes → tienda.
- Tienda: inicio con 9 pasillos en cuadrícula (como el diseño de la página) y globo "Sin descargar aplicaciones"; línea 5 de la voz lo dice.
- Notificaciones con el logo de WhatsApp. Dura 92 s.
