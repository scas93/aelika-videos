# Plantillas de pieza

La estructura base de cada formato. Se puede romper cuando la idea lo pida, pero se parte de aquí.

## Reel (15–30 s, 1080 × 1920)

| Tiempo | Bloque | Qué pasa |
|---|---|---|
| 0–3 s | **Gancho** | Texto `pieza-gancho` desde el primer cuadro sobre una foto real o el problema en escena. La voz dice el gancho. |
| 3–8 s | **Problema** (opcional en reels de 15 s) | El dolor del dueño en una o dos tomas: fila, chats sin contestar, libreta de pedidos. |
| 8–20 s | **Aelika lo resuelve** | Mockup de teléfono con escenas de las demos: el cliente pide, paga, el negocio recibe. 2–3 pasos, un subtítulo por paso. |
| últimos 2.5 s | **Cierre** | CierreMarca: logo, frase de marca y CTA en píldora. |

Portada: el cuadro del gancho, con el título centrado para el recorte 3:4 del perfil.

## Carrusel (3–10 láminas, 1080 × 1350)

| Lámina | Contenido |
|---|---|
| 1 | **Gancho**: `pieza-gancho` o `pieza-dato`, fondo `pieza-fondo-claro` o foto con velo. Una señal de “desliza” (flecha `arrow-right` del sistema) abajo a la derecha. |
| 2 a n-1 | **Una idea por lámina**: eyebrow numerado si es un paso (1/4, 2/4…), titular `pieza-titular`, cuerpo `pieza-cuerpo` (máx. 20 palabras), visual (mockup, foto o ícono grande). Fondos alternados azul → violeta → rosa. |
| n | **CTA**: titular + píldora de CTA + sello de Aelika. Fondo `pieza-fondo-tinta`. |

## Post (1 imagen, 1080 × 1350)

Un titular (`pieza-titular`, máx. 8 palabras, una frase resaltada) + un visual protagonista (foto, mockup o dato). Texto de apoyo solo si es imprescindible. El caption hace el resto.

## Historia (1–3 pantallas, 1080 × 1920)

1. **Pantalla 1:** pregunta o dato grande (`pieza-gancho`), fondo de color o foto con velo.
2. **Pantalla 2 (opcional):** cómo se ve en Aelika (mockup corto).
3. **Última:** CTA claro: “Responde *DEMO*” o sticker de enlace. Todo fuera de `seguro-historia-arriba` y `seguro-historia-abajo`.

## Lista de revisión antes de publicar

- [ ] El gancho se lee en el primer cuadro o lámina, sin sonido.
- [ ] Un solo mensaje; texto en pantalla de 8 palabras o menos por cuadro.
- [ ] Nada importante dentro de las zonas seguras ni fuera del recorte 3:4.
- [ ] Ningún texto por debajo de 32 px en el lienzo; contraste 4.5:1 (velo sobre fotos).
- [ ] Solo funciones que Aelika tiene; cifras de ejemplo presentadas como ejemplo.
- [ ] Fotos reales primero; las de Gemini sin texto, logos ni pantallas inventadas.
- [ ] Subtítulos idénticos a la voz; una voz por pieza; -14 LUFS.
- [ ] Logo solo en el cierre o como sello; nunca abre.
- [ ] Caption: gancho en la primera línea, CTA con verbo, máximo 5 hashtags con `#aelika`.
- [ ] `npm run check -- <Id> --sheet` sin errores y hoja de cuadros revisada.
