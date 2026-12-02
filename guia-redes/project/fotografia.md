# Fotografía y Gemini

Las fotos son la mitad de la marca en redes. Se ven como las del grupo **Fotos** de esta guía (las mismas cuatro del sistema de Aelika): negocios mexicanos reales y pequeños, luz natural, tonos cálidos y neutros, gente atendiendo o comprando, sin logotipos ni texto.

## Orden de preferencia

1. **Fotos del usuario** (subidas en el Estudio de contenido). Son reales: mandan siempre.
2. **Fotos del usuario editadas con Gemini** (`--ref`): extender el fondo a 9:16, limpiar un fondo, igualar la luz entre fotos.
3. **Fotos generadas con Gemini**: ambientes, fondos y escenas de apoyo cuando no hay foto propia.
4. **Escenas de la app** (Remotion) para todo lo que sea producto. Gemini **nunca** dibuja la app de Aelika.

## Qué sí y qué no

| Sí | No |
|---|---|
| Mostradores, barras, cajas, vitrinas, cocinas pequeñas | Oficinas corporativas, centros comerciales, cadenas |
| Dueños y empleados atendiendo; clientes con su teléfono | Gente posando a cámara con sonrisa de banco de imágenes |
| Luz de ventana, mañana o tarde dorada | Flash, neón, luz azul fría |
| Producto real del giro (pan, café, pesas, tijeras, cajas) | Producto genérico o de marca reconocible |
| Teléfonos de espaldas o con la pantalla sin leerse | Pantallas legibles, interfaces inventadas, texto o letreros |
| Espacio libre donde irá el texto | Encuadres llenos que no dejan dónde escribir |

## Plantilla de prompt para Gemini

Escribe el prompt en español, en este orden. Lo entre corchetes se cambia por pieza:

```
Fotografía realista de [quién y qué hace] en [tipo de negocio] pequeño en México,
[momento del día y luz: luz natural de ventana por la mañana],
[encuadre: vertical, plano medio, cámara a la altura de los ojos],
espacio libre [arriba / abajo / a la izquierda] para texto.
Estilo documental, lente de 35 mm, poca profundidad de campo,
colores cálidos y neutros, ligeramente desaturado.
Sin texto, sin letreros, sin logotipos, sin pantallas legibles.
```

Proporción con `--aspect`: `9:16` para reels e historias, `4:5` para posts y carruseles.

### Prompts base por giro

| Giro | Prompt (completa con la plantilla) |
|---|---|
| Panadería | Panadera acomodando conchas y cuernitos en charolas de una vitrina de madera, luz de mañana, espacio libre arriba |
| Cafetería | Barista entregando un café en vaso de papel sobre la barra, cliente con el teléfono en la mano de espaldas, espacio libre abajo |
| Gimnasio / estudio | Instructora ajustando la postura de una alumna en un estudio pequeño con piso de madera, luz de tarde, espacio libre arriba |
| Salón de belleza | Estilista cortando el cabello de una clienta frente al espejo, luz cálida, espejo sin reflejos de texto, espacio libre a la izquierda |
| Retail / tienda | Dueña de una tienda de barrio empacando un pedido en bolsa de papel sobre el mostrador, espacio libre arriba |
| B2B / mayoreo | Encargado revisando cajas apiladas en una bodega pequeña con luz natural, espacio libre abajo |

### Editar una foto del usuario (`--ref`)

```
Usa la foto de referencia. Mantén igual a las personas, sus caras, el lugar y los productos.
[Lo que cambia: extiende el fondo hacia arriba para un formato vertical 9:16 /
quita los objetos sueltos del mostrador / iguala la luz a una mañana cálida].
Sin texto, sin logotipos.
```

Nunca se cambia la cara, la ropa o el producto real de una persona en una foto del usuario.

## Después de generar

- Revisa manos, dedos, letreros y pantallas: si hay letras o interfaces inventadas, se regenera o se tapa con el mockup.
- El texto de la pieza **lo pone Remotion encima**, con `pieza-velo` si va sobre la foto.
- Guarda el prompt que funcionó en el `brief.md` de la pieza y, si sirve para otras, agrégalo a esta sección.

## Video generado (por evaluar)

La API de Gemini también ofrece **Veo** para clips de video cortos. Todavía no está probado en el repo: cuando se pruebe, aquí irán las reglas (duración, costo, qué tipo de tomas). Mientras, el movimiento de las fotos lo hace Remotion (ver Movimiento).
