# Brief · Alekka Artisan Bakery

- **Tipo:** demos · **variante:** personalizada (repostería con coffee bar) · **Id:** `Alekka` · **fecha:** 2026-12-03
- **Base:** `make` (Maké Repostería) + `firstLabel`/`slotsOff` nuevos en el checkout por pasos
- **Estado:** v1 en revisión. `npm run render -- Alekka` → `out/Alekka.mp4`.
- **Duración:** ~83 s · voz Eric (1.1×) · música *Sunset Groove* · intro de 236 frames

## Mensaje

Tus clientes hacen sus pedidos para hoy o con anticipación, de la manera más sencilla y rápida.

## Flujo (igual que Maké, pero recoge hoy u otro día)

1. **Entrada:** post de Instagram, perfil, Facebook y QR en el mostrador → WhatsApp.
2. **Chatbot:** menú Hacer un pedido / Ubicación / Horarios / Facturación → *Hacer un pedido* → tarjeta al menú en línea.
3. **Storefront** (`pickupStorefront` con `now.steps`): 1 Caja 10 Brownies Dubai (bestseller, destacado), 1 Galleta Pistache grande,
   1 Red Velvet rellena grande ($464) → datos → **Recogida: HOY (jue 3) a las 12:00 p. m.**; los horarios de la mañana ya pasaron (tachados)
   y se ven los días siguientes → pago en tienda / tarjeta / Apple Pay → Apple Pay → confirmado.
4. **Alekka:** aviso al encargado (WhatsApp) → tablet (`tabletOrders`) → comanda impresa (`thermalPrinter`).
5. **Add-ons:** campañas de marketing, reportes automáticos, pedidos a domicilio.
6. **Outro:** lema por defecto + "Agendemos una llamada".

## Assets y origen

- **Menú y precios:** imágenes del menú que mandó el usuario (brownies, galletas, pasteles, panqués, coffee bar).
- **Fotos:** sesión de fotos de Alekka (carpeta de Google Drive del usuario, id `1h_cXClGsPHG7_n2v9JZLahJ2O8PLxMhS`, archivos `ALEKKA_2026_NOV_FP-*.jpg`, originales 4672×7008): caja Dubai 6, Brownie Dubai 23,
  Blondie Lotus 13, Brownie chocolate 22, galletas Pistache 30, Red Velvet rellena 28, Lotus 31, Nutella 32; portada 98 (brownies sobre verde).
- **Logo:** oso + ALEKKA recortado del encabezado del menú (`public/alekka/logo.png`).
- **Colores:** verde del menú `#20362d` y crema `#fbf8ee`.

## Datos de ejemplo (no reales) y pendientes

- Clienta **Daniela Ruiz · 55 2841 7390**, pedido #2318, cola de la tablet, horarios 9 am–5 pm.
- **Pendiente del usuario:** dirección de la sucursal (hoy dice solo "Alekka Artisan Bakery") e Instagram real
  (se usó `alekka.bakery` provisional).
- Música: falta `public/musica/sunset-groove.mp3` en esta sesión; la v1 se renderizó sin música.

## Historial

- v1: base Maké; recoge HOY con horarios pasados tachados; voz reusada de Maké salvo frases 1 y 5.
- 2026-12-04: fotos para el catálogo real de Alekka: recortes cuadrados de hasta 2000 px desde los originales, con el nombre del producto (`fotos-catalogo-alekka/`, ignorada por git; se entregó como zip). Después se agregaron Coco, chocolate y nuez (FP-19, el "brownie de coco"), Pastel de Chocolate con Nuez (FP-46, redondo con azúcar glass y nuez; solo hay fotos en el café, se le puso fondo de estudio con Gemini `gemini-3-pro-image-preview` a 2K; FP-80 es un panqué, no este pastel) , Galleta Red Velvet (FP-29, la normal con chocolate blanco), Panqué de Pumpkin Spice (FP-82; FP-5 rebanado) y Panqué de Plátano con Nuez (FP-80; FP-83 sobre la caja). Panqué de Manzana, Canela y Nuez (FP-76; FP-77 de frente) y Pastel de Conejito Turín Chico (FP-78, 2 conejitos) y Grande (FP-79, 3 conejitos).
- 2026-12-04: datos reales (para una v2 del video): sucursal São Paulo 2364, Providencia, junto a Punto São Paulo; lunes a sábado 8:30 a. m.–8:00 p. m., domingo cerrado; Instagram @alekkabakery; menú completo con precios en `clientes/alekka/botpress-nodo-autonomo.md`.
- 2026-12-05: **corrección:** FP-6 (`public/alekka/caja-brownies-dubai.jpg`, usada en la v1 como "Caja 10 Brownies Dubai") es la caja **mixta Lotus y Dubai**. En el Drive solo hay cajas mixtas: Chocolate y Dubai (FP-1 a FP-4), Lotus y Dubai (FP-6 a FP-9), Dubai y coco (FP-86 a FP-88), Lotus y coco (FP-154). No hay fotos de cajas de un solo sabor ni de Chocolate y coco / Lotus y chocolate.
