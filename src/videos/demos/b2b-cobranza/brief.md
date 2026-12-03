# Brief · Cobranza B2B genérica (Distribuidora Altamira)

- **Tipo:** demo comercial · **variante:** genérica (cobranza B2B conectada al ERP) · **Id:** `B2bCobranza` · **fecha:** 2026-12-03
- **Base:** estructura de beneficios de `super-generico` + escenas nuevas de `src/scenes/cobranza.tsx`.
- **Duración:** ~83 s. Voz **Eric**, música *Sunset Groove*. **Estado:** versión ligera enviada, en revisión.

## Decisiones del usuario
- Genérico; giro de ejemplo: **distribuidora mayorista**.
- ERP: no uno neutro; "nos conectamos al ERP que ya usa tu empresa, como Odoo, SAP o CONTPAQi" (nombres en texto, sin logos).
- Ligas de pago con la imagen del negocio por **correo y WhatsApp** (lo que más le acomode); pago con **tarjeta, transferencia u OXXO**;
  la info del pago **regresa al negocio** (su ERP).
- Reglas: decir que nos adecuamos a cualquiera que tenga el negocio y mostrar las cuatro: crédito y vencimientos, pagos parciales,
  recordatorios programados, descuento por pronto pago.

## Guion (escenas → voz)
1. Gancho: ¿cuántos días tardan en pagarte y cuántas horas pasa tu equipo persiguiéndolos?
2. Dolor: perseguir pagos, pedir comprobantes, cartera vencida, capturar en el ERP.
3. Solución: "Conectamos tu ERP y tu cobranza va sola" + Cobras más rápido / A tus reglas / Cero captura.
4. Beneficio 1: ERP (Odoo, SAP, CONTPAQi, Microsip, NetSuite, y más) → Aelika → correo y WhatsApp → correo con portada y logo
   → WhatsApp con liga → liga de pago (pronto pago 2%, pagar total/abonar, transferencia con CLABE única → ¡Pago recibido!).
5. Beneficio 2: panel de reglas de cobranza (4 reglas + "las reglas que ya maneja tu negocio").
6. Beneficio 3: `tabletPayments` con facturas "En tu ERP", "Conciliado", "Capturados a mano: 0".
7. Antes vs. con Aelika → outro "Tu cobranza en automático, conectada a tu ERP." · "Agendemos 15 minutos".

## Assets y origen
- Marca ficticia **Distribuidora Altamira**: logo SVG propio (`public/b2b-cobranza/logo.svg` → `logo.png`); portada de bodega con Gemini.

## Datos de ejemplo (no reales)
- Facturas A-1042 El Patio $18,450 (pronto pago −$369 → $18,081), A-1043, A-1044; cobrado del día $248,630; CLABE ficticia.

## Pendiente
- Comentarios del usuario sobre la versión ligera; render `--completo` cuando lo apruebe.
