# Brief · Gimnasio genérico (Fuerza Gym)

- **Tipo:** demo comercial · **variante:** genérica de giro (gimnasios) · **Id:** `GymGenerico` · **fecha:** 2026-12-03
- **Base:** `super-generico` (estructura de beneficios, aprobada) + escenas de `fuerza-gym` (página de reservas y panel).
- **Duración:** ~90 s. Voz **Eric**, música *Sunset Groove*. **Estado:** en revisión con el usuario (versión ligera enviada).

## Decisiones del usuario
- Misma fórmula que el súper: le habla al dueño, **sin precio**, contra **WhatsApp y teléfono manual**, Fase 2 permitida.
- Chatbot: "Hola" → botones **Reservar clase / Preguntas frecuentes**; señalar **"Sin descargar aplicaciones"**; logo de WhatsApp en notificaciones.
- Del lado del gimnasio **no** hay WhatsApp: todo en el panel de Aelika (aprendizaje de Fuerza Gym).

## Guion (escenas → voz)
1. Gancho: ¿cuántas horas pasa tu recepción apartando lugares por WhatsApp y teléfono?
2. Dolor: bandeja saturada → apartar lugares a mano, contestar lo mismo, lista en libreta, perseguir mensualidades.
3. Solución: "Tu WhatsApp se convierte en tu recepción en línea" + Ahorras tiempo / Cobras por adelantado / Llenas tus clases.
4. Beneficio 1 · Tu equipo deja de apartar lugares: WhatsApp → página de reservas **recortada** (globo "Sin descargar aplicaciones",
   Spinning Mié 25 · 7:15, paga paquete 10 con Apple Pay) → panel "¡Clase llena!" con asistentes, paquete y lista de espera.
5. Beneficio 2 · Cobras por adelantado: `tabletPayments` con paquetes, mensualidades y transferencia que se confirma sola.
6. Beneficio 3 · Llenas tus clases: campaña a "No vienen hace 15 días" (87) → 31 reservas → al socio le llega y reserva.
7. Antes vs. con Aelika → outro "Tu gimnasio en línea, sin apartar lugares a mano." · "Agendemos 15 minutos".

## Assets y origen
- Marca ficticia **Fuerza Gym**: logo y fotos de la demo `fuerza-gym` (Wikimedia Commons, CC BY 2.0; créditos en `public/gym-generico/CREDITOS.md`).

## Datos de ejemplo (no reales)
- Precios ($150 clase, $1,200 paquete 10, $1,490 mensualidad), coaches, socios, cobrado del día ($14,860), audiencias (642 / 87 / 54),
  resultados de la campaña (31 reservas, $18,600).

## Pendiente
- Revisión del usuario; versión completa solo cuando la pida (`npm run render -- GymGenerico --completo`).
