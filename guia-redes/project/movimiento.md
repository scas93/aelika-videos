# Movimiento

Todo lo que se mueve en un reel o historia de Aelika lo anima **Remotion** (30 fps). El movimiento es **suave y con propósito**, como un buen encargado de mostrador: rápido, amable y sin aspavientos. Los tiempos y curvas son los tokens `t-*` y `curva-*`.

## Tiempos

| Token | Valor | En cuadros (30 fps) | Uso |
|---|---|---|---|
| `t-rapido` | 0.25 s | 8 | Toques, palomitas, cambios de estado, salidas |
| `t-base` | 0.45 s | 14 | Entrada de texto y tarjetas |
| `t-lento` | 0.8 s | 24 | Entrada del mockup de teléfono, cierre de marca |
| `t-escalonado` | 0.06 s | 2 | Retraso entre palabras o líneas que entran en cadena |
| `t-pantalla-min` | 1.5 s | 45 | Lo mínimo que un texto queda quieto en pantalla para leerse |
| `t-cierre` | 2.5 s | 75 | Duración del cierre con logo y CTA |

Curvas: `curva-entrada` (`cubic-bezier(0.16, 1, 0.3, 1)`, sale rápido y se asienta) para todo lo que entra; `curva-salida` (`cubic-bezier(0.7, 0, 0.84, 0)`) para lo que sale. En Remotion: `Easing.bezier(0.16, 1, 0.3, 1)` dentro de `interpolate`, o `spring({fps, frame, config: {damping: 200}})` (sin rebote).

## Patrones

| Elemento | Cómo se mueve |
|---|---|
| **Gancho** | Ya está en el **primer cuadro**, completo y legible. Puede tener un movimiento leve (escala 1.04 → 1 en `t-lento`), nunca un fade desde negro. |
| **Texto** | Entra por líneas: sube 24 px y aparece en `t-base` con `curva-entrada`, cada línea `t-escalonado` después de la anterior. Sale con un fade en `t-rapido`. |
| **Frase resaltada** | Primero entra en `pieza-tinta`; 0.3 s después cambia a `pieza-resaltado` en `t-base`. Una vez por titular. |
| **Fotos** | Acercamiento lento (Ken Burns): escala 1.00 → 1.08 durante todo el plano, hacia el sujeto. Sin giros. |
| **Mockup de teléfono** | Sube desde abajo 120 px con `spring` (damping 200) en `t-lento`; dentro, las escenas de las demos con su dedo y zooms. |
| **Tarjetas y píldoras** | Aparecen con escala 0.96 → 1 y opacidad en `t-base`; las palomitas y estados “Pagado” en `t-rapido`. |
| **Cambio de plano** | **Corte seco en el tiempo de la música** (preferido). Si hace falta transición: deslizamiento horizontal de 80 px con fade en `t-rapido`. |
| **Cierre** | Logo con la animación de entrada de Aelika, CTA en píldora que entra `t-base` después, fondo fijo, `t-cierre` en total. |

## Ritmo

- Un plano nuevo cada **1.5–3 s**. Ningún texto se queda menos de `t-pantalla-min`.
- El primer cambio de plano llega **antes de los 3 s**, para que el que mira sienta que algo pasa.
- La narración manda el corte: el plano cambia al empezar la frase que lo describe (marcas de escena en Remotion, como en las demos).

## Subtítulos

- Estilo `pieza-subtitulo` (54 px, 700), en bloques de **máximo 2 líneas y ~6 palabras**, sobre una píldora de `pieza-subtitulo-fondo` con `pieza-radio`.
- Posición: centrados, con el borde inferior en y ≈ 1440 en el lienzo de 1920 (por encima de `seguro-reel-abajo`).
- La palabra que se está diciendo cambia a `pieza-subtitulo-resaltado` (azul claro, legible sobre la píldora). Los bloques cambian sin animación, al ritmo de la voz.
- Repiten la voz **palabra por palabra**: si la voz cambia, cambian los subtítulos.

## No

Rebotes, giros, glitch, zoom de golpe, texto que tiembla, transiciones de plantilla (cubo, página, remolino), más de dos cosas moviéndose a la vez.
